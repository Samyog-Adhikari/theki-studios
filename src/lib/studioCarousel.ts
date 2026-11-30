export function slideOffset(rail: HTMLElement, slide: HTMLElement, center = false) {
  const inset = center ? (rail.clientWidth - slide.offsetWidth) / 2 : 0;
  return Math.max(0, Math.min(slide.offsetLeft - inset, rail.scrollWidth - rail.clientWidth));
}

export function scrollToSlide(rail: HTMLElement, index: number, center = false, immediate = false) {
  const slide = rail.children.item(index) as HTMLElement | null;
  if (!slide) return;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  rail.scrollTo({ left: slideOffset(rail, slide, center), behavior: immediate || reducedMotion ? 'instant' : 'smooth' });
}
