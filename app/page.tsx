// The page, a server component: the introduction, the chat and every story, all in the server's HTML.
// Adapted from the Next.js example of AI Connect (Apache-2.0, see NOTICE).

import { CHANNEL } from '../lib/chatPolicy.ts';
import { STORIES } from '../lib/stories.ts';
import { StoryChat } from './StoryChat.tsx';

export default function Home() {
  return (
    <>
    <div className="ridge" aria-hidden="true" />
    <main>
      <header>
        <a className="lockup" href={CHANNEL.url}>
          <img src="/mark.svg" alt="" width={72} height={72} />
          <span>
            <span className="wordmark">{CHANNEL.name}</span>
            <span className="tagline">Stories carved to last.</span>
          </span>
        </a>
        <h1>Nepal Stories Guide</h1>
        <p className="intro">
          Places and legends of Nepal, from a small set of researched stories. Read them below, or ask the guide. It
          answers only from these stories, using your own AI account.
        </p>
        <StoryChat />
      </header>

      <section aria-labelledby="stories-heading">
        <h2 id="stories-heading">The stories</h2>
        <ul className="stories">
          {STORIES.map((story) => (
            <li key={story.id} id={story.id}>
              <h3>{story.title}</h3>
              <p className="place">{story.place}, {story.district}</p>
              <p>{story.summary}</p>
              {story.videoUrl && (
                <p><a href={story.videoUrl}>Watch the film<span className="visually-hidden">: {story.title}</span></a></p>
              )}
            </li>
          ))}
        </ul>
      </section>

      <footer>
        <p>
          The stories come from <a href={CHANNEL.url}>{CHANNEL.name}</a>, our own YouTube channel, started to build a
          community around them.
        </p>
      </footer>
    </main>
    </>
  );
}
