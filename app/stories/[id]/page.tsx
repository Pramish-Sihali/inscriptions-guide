// One story on its own page: the pictures, what is told beside what is recorded, the film and the sources.

import type { Metadata } from 'next';
import Link from 'next/link';
import { artOf, framePath, storyAfter } from '../../../lib/art.ts';
import { STORIES } from '../../../lib/stories.ts';
import { YouTubeFilm } from '../../YouTubeFilm.tsx';

type Props = { params: Promise<{ id: string }> };

// Every page is built ahead of time, and any other address is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return STORIES.map(({ id }) => ({ id }));
}

async function storyFrom({ params }: Props) {
  const { id } = await params;
  return STORIES.find((story) => story.id === id)!;
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const story = await storyFrom(props);
  return {
    title: story.title,
    description: story.summary,
    openGraph: { title: story.title, description: story.summary, images: [framePath(story.id, 0)] },
  };
}

export default async function StoryPage(props: Props) {
  const story = await storyFrom(props);
  const { frames, films } = artOf(story.id);
  const next = storyAfter(story.id);
  return (
    <main className="story">
      <Link className="home" href="/">
        <img src="/mark.svg" alt="" width={44} height={44} />
        Inscriptions Guide
      </Link>

      <header>
        <h1>{story.title}</h1>
        <p className="place">{story.place}, {story.district}</p>
        <p className="summary">{story.summary}</p>
      </header>

      <ul className="frames" tabIndex={0} aria-label="Pictures from the film">
        {frames.map((alt, index) => (
          <li key={alt}><img src={framePath(story.id, index)} alt={alt} width={810} height={1440} /></li>
        ))}
      </ul>

      <div className="told-recorded">
        <section>
          <h2>What is told</h2>
          <p>{story.legend}</p>
        </section>
        <section>
          <h2>What is recorded</h2>
          <ul>{story.facts.map((fact) => <li key={fact}>{fact}</li>)}</ul>
        </section>
      </div>

      {films.length > 0 && (
        <section>
          <h2>Watch the film</h2>
          <div className="tall-films">
            {films.map((id, index) => (
              <YouTubeFilm key={id} id={id} tall title={films.length > 1 ? `${story.title}, part ${index + 1}` : story.title} />
            ))}
          </div>
        </section>
      )}

      <section className="sources">
        <h2>Sources</h2>
        <ul>{story.sources.map(({ name, url }) => <li key={url}><a href={url}>{name}</a></li>)}</ul>
      </section>

      <Link className="next" href={`/stories/${next.id}`}>
        <img src={framePath(next.id, 0)} alt="" width={810} height={1440} loading="lazy" />
        <span>Next story<strong>{next.title}</strong></span>
      </Link>
    </main>
  );
}
