import { copy } from '../content';
import { images } from '../content/site';

export default function Hero() {
  return (
    <section className="theki-hero sticky top-0 h-[100svh] w-full overflow-hidden" aria-label="Introduction">
      <picture>
        <source media="(max-width: 767px) and (orientation: portrait)" type="image/webp" srcSet={images.heroPortrait.srcSet} sizes="100vw" />
        <source media="(max-width: 767px) and (orientation: portrait)" srcSet={images.heroPortrait.fallback} />
        <source type="image/webp" srcSet={`${images.heroSmall} 720w, ${images.hero.src} ${images.hero.width}w`} sizes="100vw" />
        <img src={images.hero.fallback} alt="An intimate moment on a Nepali wedding day, photographed by Theki Studios" width={images.hero.width} height={images.hero.height} decoding="async" fetchPriority="high" />
      </picture>
      <div className="theki-hero-shade" aria-hidden="true" />
      <div className="theki-wrap theki-hero-inner">
        <div className="theki-hero-copy">
          <h1>{copy.hero.headline}</h1>
          <p className="theki-hero-tagline">{copy.hero.tagline}</p>
          <p className="theki-hero-description">{copy.hero.support}</p>
        </div>
      </div>
    </section>
  );
}
