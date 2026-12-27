// YouTube's own player. It never starts by itself: YouTube does not count an autoplayed embed as a view, and nobody
// likes one. See https://support.google.com/youtube/answer/171780

export function YouTubeFilm({ id, title, tall = false }: { id: string; title: string; tall?: boolean }) {
  return (
    <iframe
      className={tall ? 'film film-tall' : 'film'}
      src={`https://www.youtube.com/embed/${id}?rel=0`}
      title={title}
      loading="lazy"
      referrerPolicy="strict-origin-when-cross-origin"
      allow="encrypted-media; picture-in-picture; fullscreen"
      allowFullScreen
    />
  );
}
