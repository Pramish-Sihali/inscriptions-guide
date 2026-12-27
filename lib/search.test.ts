import assert from 'node:assert/strict';
import test from 'node:test';
import { getStory, listPlaces, searchStories } from './search.ts';
import { STORIES } from './stories.ts';

const idsFor = (query: string) => searchStories(query).map((match) => match.id);

test('a question finds its story first', () => {
  assert.equal(idsFor('Tell me a legend about a lake')[0], 'shey-phoksundo');
  assert.equal(idsFor('Who can be the priest at Manakamana?')[0], 'manakamana');
  assert.equal(idsFor('YETI')[0], 'yeti-scalp');
  assert.equal(idsFor('honey')[0], 'mad-honey');
});

test('plurals and accents do not matter', () => {
  assert.equal(idsFor('caterpillars')[0], 'yarsagumba');
  assert.equal(idsFor('Phoksundó')[0], 'shey-phoksundo');
});

test('a match holds only the short fields, and there are three at most', () => {
  const matches = searchStories('village temple king lake honey yeti');
  assert.equal(matches.length, 3);
  assert.deepEqual(Object.keys(matches[0]!), ['id', 'title', 'place', 'summary']);
});

test('nothing in common gives an empty list', () => {
  for (const query of ['Roopkund', '', '   ', 'the story of', '???']) assert.deepEqual(searchStories(query), []);
});

test('every story is found by its own id and title', () => {
  for (const story of STORIES) {
    assert.equal(getStory(story.id), story);
    assert.equal(idsFor(story.title)[0], story.id);
  }
});

test('an unknown id gives an error that lists the valid ones', () => {
  assert.throws(() => getStory('roopkund'), (error: Error) => STORIES.every((story) => error.message.includes(story.id)));
});

test('places are listed, for one district or for all', () => {
  assert.equal(listPlaces().length, STORIES.length);
  assert.deepEqual(listPlaces('dolakha district').map((entry) => entry.storyId), ['dolakha-bhimsen']);
  assert.equal(listPlaces('Solukhumbu').length, 2);
  assert.deepEqual(listPlaces('Kaski'), []);
});
