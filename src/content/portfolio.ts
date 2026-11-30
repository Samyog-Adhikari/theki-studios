import type { Photo } from './index';

function portfolioPhoto(photo: Omit<Photo, 'baseName' | 'featured' | 'widths'>): Photo {
  return { ...photo, baseName: photo.id, featured: true, widths: [640, photo.width] };
}

export const portfolio = {
  weddingLaughing: portfolioPhoto({
    id: 'wedding-couple-laughing',
    chapter: 'weddings',
    caption: 'Laughing together',
    alt: 'A newlywed couple laughs together beneath carved wooden eaves, wearing red rose garlands',
    width: 1080, height: 1620, order: 1,
  }),
  weddingHand: portfolioPhoto({
    id: 'wedding-helping-hand',
    chapter: 'weddings',
    caption: 'A helping hand',
    alt: 'A groom holding a bouquet reaches for the hand of a bride in a red veil on the stairs',
    width: 1080, height: 1620, order: 2,
  }),
  bridalPortrait: portfolioPhoto({
    id: 'wedding-bridal-portrait',
    chapter: 'weddings',
    relatedChapters: ['photoshoots'],
    caption: 'The bridal portrait',
    alt: 'Close portrait of a bride with henna-painted hands, red roses and a gold earring',
    width: 1080, height: 1620, order: 3,
  }),
  weddingQuietMoment: portfolioPhoto({
    id: 'wedding-quiet-moment',
    chapter: 'weddings',
    relatedChapters: ['photoshoots'],
    caption: 'A quiet moment',
    alt: 'A bride and groom lean close in front of a carved wooden lattice',
    width: 1080, height: 1620, order: 4,
  }),
  weddingArmInArm: portfolioPhoto({
    id: 'wedding-arm-in-arm',
    chapter: 'weddings',
    relatedChapters: ['photoshoots'],
    caption: 'Arm in arm',
    alt: 'A newlywed couple in red rose garlands stands arm in arm beneath carved wooden eaves',
    width: 1080, height: 1620, order: 5,
  }),
  weddingHenna: portfolioPhoto({
    id: 'wedding-henna-details',
    chapter: 'weddings',
    caption: 'Henna and heirlooms',
    alt: 'A bride’s henna-painted hands with rings and red bangles rest on pink fabric',
    width: 1040, height: 680, order: 6,
  }),
  volkswagenPolo: portfolioPhoto({
    id: 'car-volkswagen-polo',
    chapter: 'cars',
    caption: 'Volkswagen Polo',
    alt: 'Close-up of the grille and Volkswagen badge of a bronze Polo with a yellow racing stripe',
    width: 1080, height: 1350, order: 1,
  }),
  sunnyTypeR: portfolioPhoto({
    id: 'car-sunny-type-r',
    chapter: 'cars',
    caption: 'Sunny Type R',
    alt: 'The Sunny and Type R badges on the teal rear panel of a car beneath its spoiler',
    width: 1080, height: 1350, order: 2,
  }),
  gurkhaRacing: portfolioPhoto({
    id: 'car-gurkha-racing',
    chapter: 'cars',
    caption: 'Gurkha Racing 07',
    alt: 'The white number 07 Gurkha Racing car parked among other cars and spectators',
    width: 1080, height: 1350, order: 3,
  }),
  seraphimsStage: portfolioPhoto({
    id: 'event-seraphims-stage',
    chapter: 'events',
    caption: 'The Seraphims on stage',
    alt: 'The Seraphims perform in front of a hall lit by spectators’ phones',
    width: 1080, height: 1350, order: 1,
  }),
  seraphimsCrowd: portfolioPhoto({
    id: 'event-seraphims-crowd',
    chapter: 'events',
    caption: 'Lights up in the crowd',
    alt: 'The Seraphims play under blue light while the audience raises illuminated phones',
    width: 1080, height: 1350, order: 2,
  }),
};
