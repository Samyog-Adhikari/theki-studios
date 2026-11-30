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

export const about = {
  eyebrow: 'The studio',
  heading: 'Photography and film, made with patience.',
  paragraphs: [
    'Theki Studios is a photography and film studio. We work on weddings, cars, portraits and events, and treat every shoot as a small production: planned beforehand, directed gently on the day, and finished with care.',
    'We keep the crew small and the process simple, so you can relax in front of the camera and still end up with images that feel like you.',
  ],
  // Three short principles shown under the text
  principles: [
    { title: 'A documentary eye', text: 'We watch for real moments and let them happen.' },
    { title: 'A feel for light', text: 'Natural light first, shaped only when it helps.' },
    { title: 'Finished with care', text: 'Every image is edited by hand, never in bulk.' },
  ],
  // Optional facts, shown as a small row. Example: { label: 'Based in', value: 'Kathmandu' }
  facts: [] as { label: string; value: string }[],
  // The photo shown beside the text (id from the photo list)
  photoId: 'wedding-bridal-portrait',
};

export const howWeWork = {
  eyebrow: 'Process',
  heading: 'How we work',
  steps: [
    { title: 'Enquire', text: 'Tell us the date, the place and what you have in mind. We reply personally.' },
    { title: 'Plan', text: 'We agree the look, the schedule and the details, so the day itself runs smoothly.' },
    { title: 'Shoot', text: 'A small crew, gentle direction and no rush. We make it easy to be yourself.' },
    { title: 'Deliver', text: 'Your finished photographs and films, edited with care and ready to share and print.' },
  ],
};

export const faq = {
  eyebrow: 'Questions',
  heading: 'Good to know',
  items: [
    {
      q: 'How far ahead should we book?',
      a: 'As early as you can. Weekend dates, and weddings in particular, are taken first. Send us your date and we will tell you if it is free.',
    },
    {
      q: 'Do you travel for shoots?',
      a: 'Yes. Tell us the location when you enquire and we will confirm any travel details together with your quote.',
    },
    {
      q: 'How do you price your work?',
      a: 'Every shoot is different: the date, the hours, the number of people and what you need delivered. After hearing from you we send a clear quote.',
    },
    {
      q: 'When will we receive our photographs?',
      a: 'We confirm the delivery time with you before the shoot, based on the type and size of the project.',
    },
    {
      q: 'Can you shoot both photos and video?',
      a: 'Yes. We offer wedding and event videography alongside photography, and can plan both together so they work as one story.',
    },
    {
      q: 'Can we see more work from a shoot like ours?',
      a: 'Of course. Message us what you are planning and we will share a fuller set from a similar shoot.',
    },
  ],
};
