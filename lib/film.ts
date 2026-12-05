/*
  Remembers, in memory only, that the home opening film has already played
  on this page load. A reload or a fresh visit starts clean, so the film plays
  every time; clicking back to the home page inside the same load does not
  replay it.
*/
let played = false;
export const filmPlayed = () => played;
export const markFilmPlayed = () => {
  played = true;
};
