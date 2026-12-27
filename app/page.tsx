// The front page, a server component: the mountain, the stories, the films and what building it taught us.
// Adapted from the Next.js example of AI Connect (Apache-2.0, see NOTICE).

import Link from 'next/link';
import { artOf, framePath } from '../lib/art.ts';
import { CHANNEL } from '../lib/chatPolicy.ts';
import { STORIES } from '../lib/stories.ts';
import { FilmShelf } from './FilmShelf.tsx';

export default function Home() {
  return (
    <>
      <header className="hero">
        {/* Plays once and rests on its last frame. With reduced motion only the picture is shown. */}
        <video autoPlay muted playsInline poster="/hero.webp" aria-hidden="true" tabIndex={-1}>
          <source src="/hero.mp4" type="video/mp4" media="(prefers-reduced-motion: no-preference)" />
        </video>
        <div className="hero-words">
          <img src="/mark-paper.svg" alt="" width={64} height={64} />
          <h1>Inscriptions Guide</h1>
          <p className="tagline">Stories carved to last.</p>
        </div>
      </header>

      <main>
        <section aria-labelledby="stories-heading">
          <h2 id="stories-heading">Six stories from Nepal</h2>
          <ul className="posters">
            {STORIES.map((story) => (
              <li key={story.id}>
                <Link href={`/stories/${story.id}`}>
                  <span className="poster">
                    <img src={framePath(story.id, 0)} alt={artOf(story.id).frames[0]} width={810} height={1440} />
                  </span>
                  <h3>{story.title}</h3>
                  <p className="hook">{artOf(story.id).hook}</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="films-heading">
          <h2 id="films-heading">Films from the channel</h2>
          <FilmShelf />
        </section>

        <section className="lessons" aria-labelledby="lessons-heading">
          <div>
            <h2 id="lessons-heading">Small things that mattered</h2>
            <p>The first version took a day to build. These four changes did the most for it.</p>
            <dl>
              <div>
                <dt>They say, or it is recorded</dt>
                <dd>
                  An early answer called two dates from a legend recorded history. Now anything from a legend is told
                  with “they say”, and each story page keeps the two apart.
                </dd>
              </div>
              <div>
                <dt>The guard stopped our own link</dt>
                <dd>
                  Answers may not link to other sites, and at first that blocked our own channel. YouTube is now the one
                  exception.
                </dd>
              </div>
              <div>
                <dt>A way in when free answers are down</dt>
                <dd>
                  They were down on the day we built this. So the button to connect your own AI always stays in the
                  chat.
                </dd>
              </div>
              <div>
                <dt>Films wait for you</dt>
                <dd>Nothing plays until you press play. YouTube does not count a film that starts by itself, either.</dd>
              </div>
            </dl>
          </div>
          <img src="/jace.webp" alt="Jace, the narrator of the Inscriptions films" width={640} height={654} loading="lazy" />
        </section>
      </main>

      <footer className="night">
        <div>
          <p>
            These stories come from <a href={CHANNEL.url}>{CHANNEL.name}</a>, our YouTube channel of folklore drawn in
            code, started to build a community around them.
          </p>
        </div>
      </footer>
    </>
  );
}
