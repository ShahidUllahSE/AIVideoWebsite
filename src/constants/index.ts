export const APP_NAME = 'ClipAI'
export const APP_TAGLINE = 'AI video editing for social'
export const APP_VERSION = '0.0.0'

export const ROUTES = {
  home: '/',
  features: '/features',
  pricing: '/pricing',
  about: '/about',
  login: '/login',
  register: '/register',
  how: '/#how',
  tools: '/#tools',
  pricingAnchor: '/#pricing',
} as const

export const NAV_LINKS = [
  { label: 'Features', to: ROUTES.features },
  { label: 'Services', to: '/#services' },
  { label: 'Modes', to: ROUTES.tools },
  { label: 'How it works', to: ROUTES.how },
  { label: 'Pricing', to: ROUTES.pricing },
  { label: 'About', to: ROUTES.about },
] as const

export const PLANS = [
  {
    id: 'basic',
    name: 'Basic',
    price: 20,
    edits: '50 edits / month',
    description: 'For creators posting a few times a week.',
  },
  {
    id: 'standard',
    name: 'Standard',
    price: 40,
    edits: '100 edits / month',
    description: 'Steady output for growing channels.',
    featured: true,
  },
  {
    id: 'pro',
    name: 'Pro',
    price: 49,
    edits: '200 edits / month',
    description: 'High-volume short-form publishing.',
  },
  {
    id: 'unlimited',
    name: 'Unlimited',
    price: 99,
    edits: 'Unlimited under fair use',
    description: 'For teams and daily publishers.',
  },
] as const

export const EDITING_MODES = [
  {
    id: 'talking-head',
    name: 'Talking-head',
    summary:
      'Silence out, jump cuts in, captions on — built for speech-driven footage.',
    details: [
      'Speech-to-text transcripts',
      'Pause detection & jump cuts',
      'Optional zoom punch-ins',
      'Basic auto captions',
    ],
  },
  {
    id: 'rapid-cut',
    name: 'Rapid-cut',
    summary:
      'Faster pacing for Reels and Shorts — keep the energy, drop the dead air.',
    details: [
      'Scene & motion analysis',
      'Audio-peak aware cuts',
      'Pacing presets: normal to very fast',
      'Optional speed changes',
    ],
  },
  {
    id: 'asmr',
    name: 'ASMR & unboxing',
    summary:
      'Preserve product reveals and texture sounds without relying on dialogue.',
    details: [
      'Hand & packaging motion cues',
      'Sound-peak preservation',
      'Reveal-moment emphasis',
      'Optional zoom & speed effects',
    ],
  },
] as const

export const HOW_STEPS = [
  {
    step: '01',
    title: 'Upload',
    text: 'Drop MP4, MOV, or WebM — up to 20 minutes of raw footage.',
  },
  {
    step: '02',
    title: 'Choose a mode',
    text: 'Talking-head, rapid-cut, or ASMR/unboxing — plus optional toggles.',
  },
  {
    step: '03',
    title: 'Download',
    text: 'Preview the edit, tweak the AI title, export social-ready MP4.',
  },
] as const

export const EDIT_OPTIONS = [
  {
    title: 'Auto captions',
    text: 'Generate captions from speech with a clean MVP caption style.',
  },
  {
    title: 'Aspect ratios',
    text: 'Export 9:16, 1:1, or 16:9 — default vertical for Reels and Shorts.',
  },
  {
    title: 'Speed ramps',
    text: 'Light to aggressive presets that keep key moments at normal speed.',
  },
  {
    title: 'Keyframe zooms',
    text: 'Speaker punch-ins and reveal zooms without a manual timeline.',
  },
] as const

export const PIPELINE_STEPS = [
  { status: 'Upload', detail: 'Validated formats & limits' },
  { status: 'Analyze', detail: 'Speech, scenes, sound peaks' },
  { status: 'Edit', detail: 'Cuts, captions, pacing' },
  { status: 'Render', detail: 'Social-ready MP4' },
] as const

export const AI_SERVICES = [
  {
    title: 'Speech analysis',
    text: 'Transcripts, word timestamps, pause detection, and silence-based jump cuts.',
  },
  {
    title: 'Scene & motion AI',
    text: 'Detects activity, scene changes, and peaks to drive rapid-cut pacing.',
  },
  {
    title: 'ASMR & product cues',
    text: 'Keeps reveals, hand motion, and important sounds for unboxing footage.',
  },
  {
    title: 'Auto captions',
    text: 'Optional captions from speech with a standard social-ready style.',
  },
  {
    title: 'Smart naming',
    text: 'AI suggests a video title and clean output filename you can edit.',
  },
  {
    title: 'Render & export',
    text: 'Applies cuts, zooms, speed, and framing, then delivers downloadable MP4.',
  },
] as const
