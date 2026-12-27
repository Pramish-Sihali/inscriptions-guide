// The tools as the chat meets them: through the route, over MCP.

import assert from 'node:assert/strict';
import test from 'node:test';
import { McpToolSource } from '@tensorpass/aiconnect';
import { STORIES } from '../../../lib/stories.ts';
import { DELETE, GET, POST } from './route.ts';

const URL_ = 'http://localhost:3000/api/mcp';
const source = () => new McpToolSource(URL_, 'test', { fetch: (url, init) => POST(new Request(url, init)), announce: false });

async function call(name: string, args: Record<string, unknown>) {
  const response = await POST(new Request(URL_, {
    method: 'POST',
    headers: { 'content-type': 'application/json', accept: 'application/json, text/event-stream' },
    body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'tools/call', params: { name, arguments: args } }),
  }));
  const data = (await response.text()).split('\n').find((line) => line.startsWith('data: '));
  assert.ok(data);
  return JSON.parse(data.slice(6)).result as { isError?: boolean; content: { text: string }[] };
}

test('the chat sees three tools', async () => {
  const tools = await source().listTools();
  assert.deepEqual(tools.map((tool) => tool.name).sort(), ['get_story', 'list_places', 'search_stories']);
});

test('search_stories answers through the chat\'s own client', async () => {
  const answer = await source().callTool('search_stories', { query: 'a legend about a lake' });
  assert.equal(JSON.parse(answer as string)[0].id, 'shey-phoksundo');
});

test('get_story returns every full story past the policy check', async () => {
  for (const story of STORIES) {
    const result = await call('get_story', { id: story.id });
    assert.equal(result.isError, false);
    assert.deepEqual(JSON.parse(result.content[0]!.text), JSON.parse(JSON.stringify(story)));
  }
});

test('an unknown id comes back as an error the AI can read', async () => {
  const result = await call('get_story', { id: 'roopkund' });
  assert.equal(result.isError, true);
  assert.match(result.content[0]!.text, /manakamana/);
});

test('list_places takes a district or nothing', async () => {
  assert.equal(JSON.parse((await call('list_places', {})).content[0]!.text).length, STORIES.length);
  assert.equal(JSON.parse((await call('list_places', { district: 'Gorkha' })).content[0]!.text)[0].storyId, 'manakamana');
});

test('a query that is missing or far too long is refused', async () => {
  assert.equal((await call('search_stories', {})).isError, true);
  assert.equal((await call('search_stories', { query: 'x'.repeat(301) })).isError, true);
});

test('GET and DELETE get 405', () => {
  assert.equal(GET().status, 405);
  assert.equal(DELETE().status, 405);
});
