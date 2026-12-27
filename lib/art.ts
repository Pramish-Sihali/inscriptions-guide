// The pictures and films that go with each story. Every picture is a frame of the Inscriptions film of that story, kept
// at public/art/<story id>_<number>.webp. The words stay in stories.ts.

import { STORIES } from './stories.ts';

export type StoryArt = {
  /** One line under the picture on the front page. */
  hook: string;
  /** What each of the four frames shows, in order. The first is the cover. */
  frames: [string, string, string, string];
  /** Public films of this story on YouTube, in order. */
  films: string[];
};

const ART: Record<string, StoryArt> = {
  'dolakha-bhimsen': {
    hook: 'They say it sweats before bad news.',
    frames: [
      'The black stone of Bhimsen in its open, roofless temple',
      'The brick houses of Dolakha at dusk',
      'Porters standing around a cooking fire in a clearing',
      'A hand wiping beads of water off the stone with cotton',
    ],
    films: [],
  },
  'mad-honey': {
    hook: 'They say a dream chooses who may climb.',
    frames: [
      'A honey hunter looking up at a huge dark comb under a cliff',
      'The hunter climbing a rope ladder',
      'A man looking across the valley at the honey cliff',
      'Villagers talking around a fire at night',
    ],
    films: [],
  },
  manakamana: {
    hook: 'They say only one man knew who the queen was.',
    frames: [
      'Pilgrims in front of the gold-roofed Manakamana temple',
      'A woman in a red shawl at a window on a moonlit night',
      'A holy man kneeling in a field beside a split stone',
      'The cable car climbing the green hill to the temple',
    ],
    films: [],
  },
  'shey-phoksundo': {
    hook: 'They say a village lies at the bottom.',
    frames: [
      'The deep blue water of Phoksundo below bare cliffs',
      'A dark figure fleeing past three villagers',
      'A turquoise in an open palm',
      'The faint shapes of houses under the lake',
    ],
    films: [],
  },
  yarsagumba: {
    hook: 'Three days of walking, for 210 pieces.',
    frames: [
      'A dried caterpillar with a fungus growing from its head, in an open hand with a price tag',
      'A family walking up a mountain path',
      'A white larva in its burrow under the snow',
      'Tents and sacks at a high camp',
    ],
    films: ['MYP8w-h-R84', 'tlYVmdm_330'],
  },
  'yeti-scalp': {
    hook: 'A village lent its relic, and asked for a school.',
    frames: [
      'The dome of old hide known as the yeti scalp, lit by butter lamps',
      'Khumjung village below its mountain',
      'A monk beside the relic on its altar',
      'Children at their desks in the Khumjung school',
    ],
    films: ['vLqxZ3vOOhQ'],
  },
};

export function artOf(id: string): StoryArt {
  const art = ART[id];
  if (!art) throw new Error(`The story "${id}" has no pictures in lib/art.ts.`);
  return art;
}

export function framePath(id: string, index: number): string {
  return `/art/${id}_${index}.webp`;
}

/** The story after this one, back to the first at the end. */
export function storyAfter(id: string) {
  return STORIES[(STORIES.findIndex((story) => story.id === id) + 1) % STORIES.length]!;
}

/** Longer films from the channel for the front page. */
export const FILMS = [
  { id: '4X64c2-N37I', title: 'Pilgrims walk past this lake without looking back', thumb: '/films/4X64c2-N37I.webp' },
  { id: '9jHKqqbbUm0', title: 'He whistled on the glacier. Something whistled back', thumb: '/films/9jHKqqbbUm0.webp' },
  { id: 'M3OKQX-BUjA', title: 'I slept in a mask workshop and counted the faces', thumb: '/films/M3OKQX-BUjA.webp' },
  { id: 'nXmETtfFQZ4', title: 'Two moons in a pond. Only one is the moon', thumb: '/films/nXmETtfFQZ4.webp' },
];
