/* Where a photo sits inside its card, before any 3D tilt */
export function spot(card: HTMLElement, el: HTMLElement) {
  let x = 0;
  let y = 0;
  for (let n: HTMLElement | null = el; n && n !== card; n = n.offsetParent as HTMLElement | null) {
    x += n.offsetLeft;
    y += n.offsetTop;
  }
  return { x, y };
}

/* On cards where something runs over the card, the words float just above it but keep their size and place */
export function lift(card: HTMLElement, words: HTMLElement) {
  words.style.transformOrigin = `50% ${card.clientHeight / 2 - words.offsetTop}px`;
}
