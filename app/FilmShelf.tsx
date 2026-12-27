'use client';

// One player and a list of films. Choosing a film puts it in the player; the visitor presses play.

import { useState } from 'react';
import { FILMS } from '../lib/art.ts';
import { YouTubeFilm } from './YouTubeFilm.tsx';

export function FilmShelf() {
  const [current, setCurrent] = useState(FILMS[0]!);
  return (
    <div className="shelf">
      <YouTubeFilm key={current.id} id={current.id} title={current.title} />
      <ul>
        {FILMS.map((film) => (
          <li key={film.id}>
            <button type="button" aria-pressed={film.id === current.id} onClick={() => setCurrent(film)}>
              <img src={film.thumb} alt="" width={640} height={360} loading="lazy" />
              <span>{film.title}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
