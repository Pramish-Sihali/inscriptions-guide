// The guide's MCP server, on the site's own origin at /api/mcp. It is stateless: each POST gets a new server and a
// new transport with no session. Anyone can call this route without the page, so it limits each visitor address to
// 60 requests a minute, caps the request body, and checks each result against the chat policy before it leaves.
// The imports are relative, with their extensions, so `npm test` can load this file in plain Node.
// Adapted from the Next.js example of AI Connect (Apache-2.0, see NOTICE).

import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import {
  WebStandardStreamableHTTPServerTransport,
} from '@modelcontextprotocol/sdk/server/webStandardStreamableHttp.js';
import { checkToolResult } from '@tensorpass/aiconnect/guards';
import { z } from 'zod';
import { chatPolicy } from '../../../lib/chatPolicy.ts';
import { createRateLimit, tooManyRequests, visitorAddress } from '../../../lib/rateLimit.mjs';
import { getStory, listPlaces, searchStories } from '../../../lib/search.ts';

const MAX_BODY_BYTES = 16_384;
const READ_ONLY = { readOnlyHint: true, openWorldHint: false };
// The counts live in this process's memory, so a site that runs several copies counts in each one separately.
const rateLimit = createRateLimit({ limit: 60, windowMs: 60_000 });

const text = (value: string, isError = false) => ({ content: [{ type: 'text' as const, text: value }], isError });

// Turns a tool's text into its result, and holds back anything the policy keeps internal.
const checked = (value: string, isError = false) => (checkToolResult(value, chatPolicy).ok
  ? text(value, isError)
  : text('This result is not available.', true));

function guideServer(): McpServer {
  const server = new McpServer({ name: 'nepal-stories-guide', version: '0.1.0' });

  server.registerTool('search_stories', {
    title: 'Search the stories',
    description: 'Find stories by the words of a question, such as a place, a person or a thing. Returns up to three '
      + 'matches as JSON, the closest first, each with an id for get_story. An empty list means no story shares a word '
      + 'with the query: try one other word, then say the stories do not cover it.',
    inputSchema: { query: z.string().max(300).describe('The words to look for, such as "lake" or "Manakamana priest".') },
    annotations: READ_ONLY,
  }, async ({ query }) => checked(JSON.stringify(searchStories(query))));

  server.registerTool('get_story', {
    title: 'Read one story',
    description: 'Read one full story as JSON. "legend" is what is told and "facts" is what is recorded, so keep the '
      + 'two apart in the answer. "sources" lists where it comes from, and "videoUrl" is its film, when there is one.',
    inputSchema: { id: z.string().max(100).describe('A story id from search_stories or list_places.') },
    annotations: READ_ONLY,
  }, async ({ id }) => {
    try {
      return checked(JSON.stringify(getStory(id)));
    } catch (error) {
      return checked((error as Error).message, true);
    }
  });

  server.registerTool('list_places', {
    title: 'List the places',
    description: 'List the places that have a story, as JSON with each place, its district and its story id. Use it '
      + 'for questions about a district, or about which stories there are.',
    inputSchema: {
      district: z.string().max(100).optional().describe('A district of Nepal, such as "Gorkha". Leave it out for all.'),
    },
    annotations: READ_ONLY,
  }, async ({ district }) => checked(JSON.stringify(listPlaces(district))));

  return server;
}

export async function POST(request: Request): Promise<Response> {
  // Vercel and nginx overwrite X-Real-IP with the visitor's address. Behind another proxy, name the header it sets.
  const allowed = rateLimit(visitorAddress(request.headers, 'x-real-ip'));
  if (!allowed.ok) {
    return tooManyRequests(allowed.retryAfterSeconds);
  }
  const transport = new WebStandardStreamableHTTPServerTransport({
    sessionIdGenerator: undefined,
    maxRequestBodySize: MAX_BODY_BYTES,
  });
  await guideServer().connect(transport);
  return transport.handleRequest(request);
}

// A stateless server opens no stream for GET and keeps no session for DELETE to end.
function methodNotAllowed(): Response {
  return Response.json({ error: 'Method not allowed' }, { status: 405, headers: { Allow: 'POST' } });
}

export const GET = methodNotAllowed;
export const DELETE = methodNotAllowed;
