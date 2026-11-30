import { WALL_FILTER_EVENT, type WallFilter } from './scrollTo';
import { scrollTo } from './smoothScroll';

export function studioHeaderHeight() {
  return document.querySelector('.theki-header')?.getBoundingClientRect().height ?? 64;
}

export function goToStudioSection(id: string, filter: WallFilter = 'all') {
  const section = document.getElementById(id);
  if (!section) return;
  if (id === 'work') window.dispatchEvent(new CustomEvent(WALL_FILTER_EVENT, { detail: filter }));
  else {
    const heading = section.querySelector<HTMLElement>('h2, h3');
    if (heading) {
      heading.tabIndex = -1;
      heading.focus({ preventScroll: true });
    }
  }
  scrollTo(Math.max(0, section.getBoundingClientRect().top + window.scrollY - studioHeaderHeight()));
}
