// The three lookups behind the chat's tools. Plain word matching is enough for a handful of stories.

import { STORIES } from './stories.ts';
import type { Story } from './types.ts';

export type StoryMatch = Pick<Story, 'id' | 'title' | 'place' | 'summary'>;
export type PlaceEntry = Pick<Story, 'place' | 'district'> & { storyId: string };

const MAX_MATCHES = 3;

// Words that say nothing about which story is meant. Every story here is a legend or story from Nepal.
const IGNORED = new Set(('a an and any about are at by can do does for from give have how i in is it know legend me my of '
  + 'on or place story tell that the there this to was what when where which who why with you your nepal').split(' '));

/** Lower case, without accents, split into words, each without a plural ending. */
function wordsOf(text: string): string[] {
  const plain = text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
  return (plain.match(/[\p{L}\p{N}]+/gu) ?? []).map(singular);
}

function singular(word: string): string {
  if (word.length > 4 && word.endsWith('ies')) return `${word.slice(0, -3)}y`;
  if (word.length > 3 && word.endsWith('s') && !word.endsWith('ss')) return word.slice(0, -1);
  return word;
}

// A word in the title or place says more about a story than the same word deep in its text.
function scoreOf(story: Story, wanted: string[]): number {
  const fields: [string, number][] = [
    [`${story.id} ${story.title} ${story.place} ${story.district}`, 5],
    [story.summary, 2],
    [`${story.legend} ${story.facts.join(' ')}`, 1],
  ];
  let score = 0;
  for (const [text, weight] of fields) {
    const words = new Set(wordsOf(text));
    score += weight * wanted.filter((word) => words.has(word)).length;
  }
  return score;
}

/** Up to three stories that share a word with the query, the closest first. */
export function searchStories(query: string): StoryMatch[] {
  const wanted = [...new Set(wordsOf(query))].filter((word) => !IGNORED.has(word));
  return STORIES
    .map((story) => ({ story, score: scoreOf(story, wanted) }))
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, MAX_MATCHES)
    .map(({ story: { id, title, place, summary } }) => ({ id, title, place, summary }));
}

/** The full story, or an error that names the ids there are. */
export function getStory(id: string): Story {
  const story = STORIES.find((candidate) => candidate.id === id.trim().toLowerCase());
  if (!story) {
    throw new Error(`No story has the id "${id}". The ids are: ${STORIES.map((known) => known.id).join(', ')}.`);
  }
  return story;
}

/** Every place with a story, or only those in one district. */
export function listPlaces(district?: string): PlaceEntry[] {
  const wanted = wordsOf(district ?? '').filter((word) => word !== 'district').join(' ');
  return STORIES
    .filter((story) => !wanted || wordsOf(story.district).join(' ') === wanted)
    .map((story) => ({ place: story.place, district: story.district, storyId: story.id }));
}
