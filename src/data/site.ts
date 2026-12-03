// Single source of truth for the site's content.
// Everything marked TODO is placeholder content: replace it with the real
// details before launch.

export const site = {
  name: 'Imagendary Vietnam',
  shortName: 'Imagendary',
  tagline: 'Real estate photo editing that makes listings sell',
  description:
    'Imagendary Vietnam edits real estate photos for photographers, agents and agencies worldwide: HDR blending, virtual staging, day to dusk, object removal and floor plans, delivered in 24 hours.',
  email: 'hello@imagendary.vn', // TODO: real contact email
  phone: '+84 000 000 000', // TODO: real phone / WhatsApp number
  whatsapp: '', // TODO: e.g. 84901234567 (digits only) to show a WhatsApp link
  address: 'Ho Chi Minh City, Vietnam', // TODO: real address
  hours: 'Our editors work around the clock, 7 days a week',
  socials: [
    // TODO: real profile URLs. Empty URLs are hidden.
    { label: 'Facebook', url: '' },
    { label: 'Instagram', url: '' },
    { label: 'LinkedIn', url: '' },
  ],
  freeTrialImages: 3,
  standardTurnaround: '24 hours',
  rushTurnaround: '12 hours',
};

export type Scene = 'exterior' | 'interior' | 'kitchen' | 'aerial' | 'plan';

export interface Service {
  slug: string;
  name: string;
  summary: string;
  description: string;
  includes: string[];
  price: number; // USD
  unit: string;
  scene: Scene;
  beforeState: string;
  afterState: string;
}

// TODO: replace prices and wording with Imagendary's real price list.
export const services: Service[] = [
  {
    slug: 'photo-enhancement',
    name: 'Photo enhancement',
    summary: 'Single exposures corrected for color, white balance and perspective.',
    description:
      'For photographers who shoot one bracket per angle. We fix white balance, lift shadows, straighten verticals and clean up the window views so every room looks the way it felt in person.',
    includes: ['White balance and color correction', 'Vertical and lens correction', 'Window pull where possible', 'Sky brightening'],
    price: 0.8,
    unit: 'per image',
    scene: 'interior',
    beforeState: 'dim',
    afterState: 'bright',
  },
  {
    slug: 'hdr-blending',
    name: 'HDR blending',
    summary: '3 to 7 brackets blended by hand into one natural, evenly lit frame.',
    description:
      'Hand-blended, never auto-merged. Our editors balance interior light against the view outside, so you get clean windows and natural walls without the grey, over-processed HDR look.',
    includes: ['Manual blending of 3–7 brackets', 'Natural window views', 'Color cast removal', 'Verticals and perspective'],
    price: 1.2,
    unit: 'per image',
    scene: 'interior',
    beforeState: 'dim',
    afterState: 'bright',
  },
  {
    slug: 'flambient',
    name: 'Flash and ambient',
    summary: 'Flash frames layered over ambient light for crisp, true-to-life color.',
    description:
      'The flambient method gives the cleanest whites and the most accurate color. Send us your flash and ambient frames and we layer them for a bright, editorial finish.',
    includes: ['Flash and ambient layering', 'Window masking', 'Color-accurate walls and ceilings', 'Reflection cleanup'],
    price: 2.5,
    unit: 'per image',
    scene: 'kitchen',
    beforeState: 'dim',
    afterState: 'bright',
  },
  {
    slug: 'virtual-staging',
    name: 'Virtual staging',
    summary: 'Empty rooms furnished in a style that suits the property and its buyers.',
    description:
      'Buyers struggle to picture scale in an empty room. We furnish it digitally in the style you choose (modern, Scandinavian, coastal, classic) with realistic shadows and light.',
    includes: ['Choice of furniture style', 'Realistic shadows and reflections', 'One free revision', 'Unstaged original included'],
    price: 18,
    unit: 'per image',
    scene: 'interior',
    beforeState: 'empty',
    afterState: 'staged',
  },
  {
    slug: 'day-to-dusk',
    name: 'Day to dusk',
    summary: 'Daytime exteriors turned into warm twilight shots with glowing windows.',
    description:
      'Twilight photos earn more clicks than any other listing image. We convert your daytime exterior into a dusk scene with a natural sky, warm window glow and lit landscaping.',
    includes: ['Twilight sky replacement', 'Warm window and interior glow', 'Exterior and garden lighting', 'Lawn and pool enhancement'],
    price: 4,
    unit: 'per image',
    scene: 'exterior',
    beforeState: 'overcast',
    afterState: 'dusk',
  },
  {
    slug: 'sky-replacement',
    name: 'Sky replacement',
    summary: 'Grey, blown-out skies swapped for a clear blue that matches the light.',
    description:
      'Bad weather should not delay a listing. We replace flat skies with a blue sky that matches the direction and warmth of the light in your frame, and green up the lawn while we are at it.',
    includes: ['Sky matched to scene lighting', 'Grass greening', 'Edge-accurate masking around trees', 'Reflection updates in windows'],
    price: 0.5,
    unit: 'per image',
    scene: 'exterior',
    beforeState: 'overcast',
    afterState: 'day',
  },
  {
    slug: 'object-removal',
    name: 'Object removal',
    summary: 'Clutter, cars, cords and personal items removed without a trace.',
    description:
      'From a stray power cord to a full room of furniture, we remove what distracts from the property and rebuild the floor, walls and light behind it.',
    includes: ['Small item cleanup', 'Furniture removal', 'Car, bin and sign removal', 'Personal photo and name blurring'],
    price: 3,
    unit: 'per image',
    scene: 'kitchen',
    beforeState: 'cluttered',
    afterState: 'bright',
  },
  {
    slug: 'floor-plans',
    name: '2D floor plans',
    summary: 'Clean, branded floor plans redrawn from your sketch or measurements.',
    description:
      'Send a hand sketch, laser measurements or an old plan and we redraw it as a clean, branded 2D floor plan with room names, dimensions and total area.',
    includes: ['Room names and dimensions', 'Total floor area', 'Your logo and colors', 'PDF, JPG and PNG files'],
    price: 15,
    unit: 'per plan',
    scene: 'plan',
    beforeState: 'sketch',
    afterState: 'plan',
  },
];

export const process = [
  {
    title: 'Upload your photos',
    text: 'Share a Dropbox, Google Drive or WeTransfer link through the order form. Add notes for anything specific.',
  },
  {
    title: 'We edit by hand',
    text: 'A dedicated editor works on your order and a second editor checks every image before delivery.',
  },
  {
    title: 'Download and list',
    text: `Edited files arrive in your inbox within ${site.standardTurnaround}. Revisions are free until you are happy.`,
  },
];

export const faqs = [
  {
    q: 'How do I send you my photos?',
    a: 'Upload your RAW or JPG files to Dropbox, Google Drive, WeTransfer or any file-sharing service and paste the link into the order form. We confirm the order by email within a few hours.',
  },
  {
    q: 'How fast will I get my photos back?',
    a: `Standard orders are delivered within ${site.standardTurnaround}. Rush delivery within ${site.rushTurnaround} is available for most services.`,
  },
  {
    q: 'Can I try the service before paying?',
    a: `Yes. Your first ${site.freeTrialImages} images are edited free of charge so you can judge our quality on your own work.`,
  },
  {
    q: 'What if I am not happy with an edit?',
    a: 'Tell us what to change and we will redo it at no cost. Revisions are free and unlimited for the same brief.',
  },
  {
    q: 'How do I pay?',
    a: 'We invoice monthly or per order. Payment by PayPal, bank transfer or card is accepted.', // TODO: confirm payment methods
  },
  {
    q: 'Can you match my existing editing style?',
    a: 'Yes. Send two or three reference images with your first order and we will save your style so every future order matches it.',
  },
];
