'use client';

// The chat panel, answered by the visitor's own AI account with the tools of the route at /api/mcp. It is the only
// client component: the panel holds React state and calls the tools from the browser.
// Adapted from the Next.js example of AI Connect (Apache-2.0, see NOTICE).

import { useState } from 'react';
import { AiConnect } from '@tensorpass/aiconnect';
import { AiChatPanel, AiConnectProvider, ConnectButton } from '@tensorpass/aiconnect-react';
import '@tensorpass/aiconnect-react/styles.css';
import { chatPolicy } from '../lib/chatPolicy.ts';

// The site key is public. Without one the chat still works through AI Wallet or OpenRouter. An empty value, as in
// .env.example, counts as no key.
function createClient() {
  return new AiConnect({ siteKey: process.env.NEXT_PUBLIC_TENSORPASS_SITE_KEY || undefined });
}

export function StoryChat() {
  // The function runs once, so each page load has one client.
  const [client] = useState(createClient);
  return (
    <AiConnectProvider client={client} locale="en">
      <AiChatPanel
        mcp="/api/mcp"
        system={chatPolicy.instructions}
        guards={chatPolicy}
        title="Nepal stories guide"
        launcherLabel="Ask the guide"
        suggestions={chatPolicy.sampleQuestions}
        toolLabels={{
          search_stories: 'Searching the stories',
          get_story: 'Reading the story',
          list_places: 'Looking up places',
        }}
        // Stays in reach when TensorPass's free answers are down, so a visitor can still use their own AI.
        footer={<ConnectButton />}
        credit
      />
    </AiConnectProvider>
  );
}
