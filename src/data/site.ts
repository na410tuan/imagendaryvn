// Single source of truth for the site's content.
// Facts and prices come from imagendary.vn (December 2026).

export const site = {
  name: 'Imagendary Vietnam',
  shortName: 'Imagendary',
  tagline: 'Real estate photo editing delivered by your next morning',
  description:
    'Imagendary Vietnam edits real estate photos and videos for photographers, studios and agencies in the US, Australia and Europe: HDR, virtual staging, virtual twilight and video, delivered by your next morning.',
  email: 'imagendary.vn@gmail.com',
  phone: '+84 888 820 825',
  whatsappUrl: 'https://wa.me/message/4IW3D7ON4DXQG1',
  location: 'Vietnam',
  markets: 'the US, Australia and Europe',
  yearsExperience: 8,
  socials: [
    { label: 'Facebook', url: 'https://facebook.com/imagendary.vn' },
    { label: 'Instagram', url: 'https://instagram.com/imagendary.vn' },
  ],
  freeTest: '3–5 images',
  turnaround: 'by your next morning',
};

export type Scene = 'exterior' | 'interior' | 'kitchen' | 'video' | 'plan';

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

export const services: Service[] = [
  {
    slug: 'hdr-photo-editing',
    name: 'HDR photo editing',
    summary: 'Bracket blending, window pulls, sky replacement, colour correction and straight verticals.',
    description:
      'Send your brackets and we blend them into one natural, evenly lit frame. Interior light is balanced against the view outside, skies are replaced where needed and every vertical is straightened, with a consistent look across every photo in the listing.',
    includes: ['HDR and flambient blending', 'Window pulls', 'Sky replacement', 'Colour correction', 'Straight verticals'],
    price: 1,
    unit: 'per image',
    scene: 'interior',
    beforeState: 'dim',
    afterState: 'bright',
  },
  {
    slug: 'virtual-staging',
    name: 'Virtual staging',
    summary: 'Empty rooms furnished with realistic, modern furniture that helps buyers picture the space.',
    description:
      'Buyers struggle to picture scale and use in an empty room. We furnish it digitally with realistic, modern furniture, so the space reads as a home the moment it appears in a listing.',
    includes: ['Realistic, modern furniture', 'Natural light and shadows', 'Matched to the room’s perspective'],
    price: 15,
    unit: 'per image',
    scene: 'interior',
    beforeState: 'empty',
    afterState: 'staged',
  },
  {
    slug: 'virtual-twilight',
    name: 'Virtual twilight',
    summary: 'Daytime exteriors turned into warm dusk shots with a glowing sky and lit windows.',
    description:
      'A twilight exterior makes a listing stand out, without sending a photographer back at dusk. We turn your daytime shot into a warm evening scene with a glowing sky and lit windows.',
    includes: ['Glowing dusk sky', 'Warm, lit windows', 'Evening light on the facade and garden'],
    price: 3,
    unit: 'per image',
    scene: 'exterior',
    beforeState: 'day',
    afterState: 'dusk',
  },
  {
    slug: 'video-editing',
    name: 'Video editing',
    summary: 'Real estate walkthrough videos edited into a smooth, polished tour.',
    description:
      'Send your raw walkthrough footage and we cut it into a smooth, polished property tour with consistent colour from room to room, ready to share with buyers.',
    includes: ['Smooth, polished walkthrough', 'Consistent colour from room to room', 'Ready for listing sites and social media'],
    price: 60,
    unit: 'per video',
    scene: 'video',
    beforeState: 'dim',
    afterState: 'bright',
  },
];

export const process = [
  {
    title: 'Send your files',
    text: 'Share a Dropbox, Google Drive or WeTransfer link through the order form in your afternoon or evening.',
  },
  {
    title: 'We edit while you sleep',
    text: 'Our team in Vietnam edits your photos with a natural look that stays consistent across every photo in the listing.',
  },
  {
    title: 'Deliver to your agents',
    text: 'The finished files are back before your next morning, ready to deliver to your agents.',
  },
];

export const faqs = [
  {
    q: 'How do I send you my files?',
    a: 'Upload your photos or footage to Dropbox, Google Drive, WeTransfer or any file-sharing service and paste the link into the order form. You can also message us by email or WhatsApp.',
  },
  {
    q: 'How fast will I get my photos back?',
    a: 'Because we work while you sleep, files sent in your afternoon or evening are delivered by your next morning.',
  },
  {
    q: 'Can I try the service before paying?',
    a: `Yes. We offer a free test on ${site.freeTest}, no strings attached.`,
  },
  {
    q: 'Who do you work with?',
    a: `For ${site.yearsExperience} years we have been editing property photos for photographers, studios and real estate agencies in ${site.markets}.`,
  },
  {
    q: 'Will my photos look over-processed?',
    a: 'No. We keep the look natural and consistent across every photo in a listing.',
  },
];
