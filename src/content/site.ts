import { getPhotoSrc, getPhotoSrcSet, type Photo } from './index';
import { portfolio } from './portfolio';
import { EMAIL, WHATSAPP_NUMBER, packageData } from './booking';

export const PRODUCTIONS_URL = 'https://REPLACE-WITH-PRODUCTIONS-DOMAIN';

export const contact = {
  email: EMAIL,
  phone: WHATSAPP_NUMBER.slice(3),
  phoneHref: `tel:+${WHATSAPP_NUMBER}`,
  location: 'Kathmandu, Nepal',
};

export type StudioImage = {
  src: string;
  srcSet?: string;
  fallback: string;
  alt: string;
  width: number;
  height: number;
};

function studioImage(filename: string, alt: string, width = 400, height = 400): StudioImage {
  return { src: `/studio/${filename}.webp`, fallback: `/studio/${filename}.jpg`, alt, width, height };
}

function portfolioImage(photo: Photo): StudioImage {
  return {
    src: getPhotoSrc(photo, 'thumbnail'),
    srcSet: getPhotoSrcSet(photo),
    fallback: `/studio/${photo.baseName}.jpg`,
    alt: photo.alt,
    width: photo.width,
    height: photo.height,
  };
}

export const images = {
  hero: studioImage('hero', portfolio.weddingHenna.alt, 1040, 680),
  heroSmall: '/studio/hero-small.webp',
  heroPortrait: portfolioImage(portfolio.weddingLaughing),
  wedding: portfolioImage(portfolio.weddingLaughing),
  portraits: portfolioImage(portfolio.bridalPortrait),
  cars: portfolioImage(portfolio.sunnyTypeR),
  quietMoment: portfolioImage(portfolio.weddingQuietMoment),
  helpingHand: portfolioImage(portfolio.weddingHand),
  events: portfolioImage(portfolio.seraphimsCrowd),
  gold: portfolioImage(portfolio.weddingHenna),
  platinum: portfolioImage(portfolio.weddingQuietMoment),
  diamond: portfolioImage(portfolio.weddingArmInArm),
  productions: studioImage('productions', 'A camera operator films on an amber-lit set', 1440, 810),
  productionsLogo: {
    src: '/studio/theki-productions-logo.png',
    alt: 'Theki Productions logo with a wooden theki and Nepali lettering',
    width: 1254,
    height: 1254,
  },
};

export const stories = [
  { image: images.wedding, label: 'Weddings', title: 'Laughing together', description: 'A candid moment between newlyweds', chapter: 'weddings' },
  { image: images.portraits, label: 'Portraits', title: 'The bridal portrait', description: 'Henna, gold and red roses', chapter: 'photoshoots' },
  { image: images.cars, label: 'Cars', title: 'Sunny Type R', description: 'A close-up of the teal rear panel', chapter: 'cars' },
  { image: images.quietMoment, label: 'Portraits', title: 'A quiet moment', description: 'A couple against a carved lattice', chapter: 'photoshoots' },
  { image: images.helpingHand, label: 'Weddings', title: 'A helping hand', description: 'A moment between rituals', chapter: 'weddings' },
  { image: images.events, label: 'Events', title: 'The Seraphims live', description: 'A crowd lit by phone lights', chapter: 'events' },
] as const;

export const weddingPackages = packageData.map((plan) => ({ ...plan, image: images[plan.id] }));
export type WeddingPackage = (typeof weddingPackages)[number];

export const testimonials: { quote: string; name: string; detail?: string }[] = [];
