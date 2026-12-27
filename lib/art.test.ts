import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { test } from 'node:test';
import { FILMS, artOf, framePath, storyAfter } from './art.ts';
import { STORIES } from './stories.ts';

const inPublic = (path: string) => existsSync(new URL(`../public${path}`, import.meta.url));

test('every story has its four pictures', () => {
  for (const { id } of STORIES) {
    artOf(id).frames.forEach((alt, index) => {
      assert.ok(alt.length > 0);
      assert.ok(inPublic(framePath(id, index)), `${framePath(id, index)} is missing`);
    });
  }
});

test('the film a story links to is one of the films on its page', () => {
  for (const { id, videoUrl } of STORIES) {
    const { films } = artOf(id);
    assert.equal(Boolean(videoUrl), films.length > 0, id);
    if (videoUrl) assert.ok(videoUrl.includes(films[0]!), id);
  }
});

test('every film on the front page has its picture', () => {
  for (const film of FILMS) assert.ok(inPublic(film.thumb), film.thumb);
});

test('the next links pass through every story once', () => {
  const seen = new Set<string>();
  let id = STORIES[0]!.id;
  while (!seen.has(id)) {
    seen.add(id);
    id = storyAfter(id).id;
  }
  assert.equal(seen.size, STORIES.length);
});
