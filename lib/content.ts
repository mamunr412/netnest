export const services = [
  {
    title: "Show Concept & Script Development",
    text: "Format architecture, episode outlines, narrative hooks, and guest interview research briefs structured to keep listeners engaged from cold open to outro.",
  },
  {
    title: "Studio Audio Engineering & Mastering",
    text: "Multi-track vocal leveling, spectral noise reduction, filler-word cleanup, custom sound design, and -16 LUFS broadcast loudness mastering.",
  },
  {
    title: "Dynamic Ad Integration & Monetization Setup",
    text: "Technical configuration of pre-roll, mid-roll, and post-roll dynamic ad markers, host-read sponsor spot production, and RSS monetization readiness.",
  },
  {
    title: "Multi-Platform Publishing & Show Notes",
    text: "Complete RSS feed management, ID3 metadata encoding, episode cover art formatting, timestamped show notes, and syndication to Apple Podcasts & Spotify.",
  },
];

export const process = [
  {
    title: "Discovery & concept",
    text: "We review your goals, audience and format, then shape the show concept and episode plan.",
  },
  {
    title: "Scripting & recording",
    text: "Episode outlines, scripts and voice production, recorded or produced to a consistent standard.",
  },
  {
    title: "Editing & mastering",
    text: "Noise removal, voice clarity, sound design, music ducking and loudness mastering for every episode.",
  },
  {
    title: "Publishing & growth",
    text: "RSS setup, distribution to Spotify, Apple Podcasts and other hosts, ad-slot configuration and episode SEO.",
  },
];

export const whyChooseUs = [
  {
    title: "Production under one roof",
    text: "Scripting, voice, editing, mastering and distribution handled by one team.",
  },
  {
    title: "Broadcast-ready audio",
    text: "Clean, balanced episodes mastered to platform loudness standards.",
  },
  {
    title: "Platform expertise",
    text: "Hands-on with Spotify, Apple Podcasts, Libsyn, Spreaker and Podbean feeds.",
  },
  {
    title: "Organic growth only",
    text: "Episode SEO and real listeners. No bots, no fake streams.",
  },
  {
    title: "Clear deliverables",
    text: "Fixed monthly packages with defined episode counts and turnaround.",
  },
  {
    title: "Registered US business",
    text: "NETNEST LLC, with a registered US office and written agreements.",
  },
];

export type Show = {
  id: string;
  category: string;
  title: string;
  text: string;
  spotify?: string;
  image?: string;
};

export const shows: Show[] = [
  {
    id: "soulfood-and-lemonade",
    category: "News & Politics",
    title: "SoulFood and Lemonade",
    text: "A heartfelt talk show serving up real stories, culture and community, with comfort-food warmth and a fresh squeeze of optimism in every episode.",
    spotify: "https://open.spotify.com/show/66Yio6hIsdKwwSE2ceMbu9",
    image: "/shows/soulfood-and-lemonade.png",
  },
  {
    id: "the-petty-murphy-project",
    category: "Entertainment (and TV)",
    title: "The Petty Murphy Project",
    text: "Bold opinions and no-holds-barred commentary on the latest TV, celebrity buzz and pop culture moments, served with humor and a healthy dose of petty.",
    spotify: "https://open.spotify.com/show/6QWubvcq5IF23qtL1gLk01",
    image: "/shows/the-petty-murphy-project.png",
  },
  {
    id: "classic-jazz-visions",
    category: "Music & Jazz",
    title: "Classic Jazz Visions with Michael Persico",
    text: "Host Michael Persico takes listeners on a journey through jazz history, spotlighting legendary artists, iconic albums and the timeless sound of the classic era.",
    spotify: "https://open.spotify.com/show/7Ceqhhi93tyVXrl5hqE7q4",
    image: "/shows/classic-jazz-visions.png",
  },
];

export const reviews = [
  {
    quote:
      "They rewrote our listing and episode titles, and listeners finally started finding the show by search.",
    name: "Dana Whitfield",
    role: "Host, The Creator Signal",
    country: "United States",
    initials: "DW",
    tint: 0,
  },
  {
    quote:
      "Our launch week was planned down to the trailer and the first three episodes. Nothing was left to chance.",
    name: "Marcus Bell",
    role: "Founder, Studio Notes",
    country: "Canada",
    initials: "MB",
    tint: 1,
  },
  {
    quote:
      "The social clips look like they were made by someone who actually listened to the episode.",
    name: "Priya Nair",
    role: "Producer, Voices Unscripted",
    country: "United Kingdom",
    initials: "PN",
    tint: 2,
  },
  {
    quote:
      "They booked me on three related shows in one season, and each guest spot brought new listeners to ours.",
    name: "Tom Alvarez",
    role: "Host, The Creator Signal",
    country: "United States",
    initials: "TA",
    tint: 3,
  },
  {
    quote:
      "The monthly report is plain and honest. I can see what moved and what did not.",
    name: "Hannah Roe",
    role: "Co-host, Studio Notes",
    country: "Australia",
    initials: "HR",
    tint: 0,
  },
  {
    quote:
      "One team handled our distribution, our promo swaps and our artwork, so we could just keep recording.",
    name: "Ian Cho",
    role: "Host, Voices Unscripted",
    country: "United States",
    initials: "IC",
    tint: 1,
  },
  {
    quote:
      "They cleaned up our show description and category choices, and the listing finally reads the way the show sounds.",
    name: "Lachlan Pryor",
    role: "Host, Off the Grid Radio",
    country: "Australia",
    initials: "LP",
    tint: 2,
  },
  {
    quote:
      "They found guests who fit our audience and set up swaps with two neighbouring shows. It felt like a real partnership.",
    name: "Katrin Vogel",
    role: "Producer, Klartext Talk",
    country: "Germany",
    initials: "KV",
    tint: 3,
  },
  {
    quote:
      "Every month I get a clear summary of what we did and what comes next. No jargon, no guessing.",
    name: "Jordan Ellis",
    role: "Founder, Small Batch Stories",
    country: "United States",
    initials: "JE",
    tint: 0,
  },
];

export const team = [
  {
    name: "Jhon Auther",
    role: "Senior Audio Engineer",
    initials: "JA",
    tint: 1,
  },
  { name: "Shohagata", role: "Podcast Producer", initials: "S", tint: 0 },
  {
    name: "Eric Rayan",
    role: "Distribution & Publishing Specialist",
    initials: "ER",
    tint: 1,
  },
];

export const aboutBullets = [
  "End-to-end podcast production",
  "Audio engineering & mastering",
  "Scripting & voice production",
  "Multi-platform distribution & RSS",
  "Dynamic ad-slot setup",
  "Podcast SEO & organic growth",
];

export const mission =
  "At NETNEST LLC, our mission is to make professional podcast production simple for brands and creators. We handle concept, scripting, voice production, audio engineering and multi-platform distribution, so every episode sounds polished and reaches its audience on the platforms that matter.";

export const vision =
  "To be the production studio independent creators and brands trust most: one team that takes a show from idea to published episode, with studio-grade audio and clear, fixed-price packages.";

export const heroStats = [
  {
    value: "48kHz / 24-Bit",
    label: "Broadcast LUFS Studio Mastering",
    tone: "text-brand-600",
  },
  {
    value: "Turnkey Workflow",
    label: "Script, Sound Design & Post-Production",
    tone: "text-navy-900",
  },
  {
    value: "Global RSS Sync",
    label: "Spotify, Apple Podcasts & YouTube",
    tone: "text-ink",
  },
];

export type Package = {
  id: string;
  tier: string;
  name: string;
  description: string;
  price: string;
  badge?: string;
  cta: string;
  features: string[];
};

export const packages: Package[] = [
  {
    id: "starter",
    tier: "Starter",
    name: "Starter Edit",
    description:
      "Ideal for solo hosts who record raw audio and need clean post-production.",
    price: "$299",
    cta: "Get Started",
    features: [
      "4 Episodes Audio Editing",
      "Noise Reduction & Mastering",
      "Basic Episode SEO",
    ],
  },
  {
    id: "growth",
    tier: "Growth",
    name: "Growth Studio",
    description:
      "Complete editorial, sound design, and multi-channel publishing for growing shows.",
    price: "$599",
    badge: "Most Popular Studio Plan",
    cta: "Get Started",
    features: [
      "8 Episodes Full Production",
      "Script Assistance",
      "Multi-Platform RSS Distribution",
      "Dynamic Ad Setup",
    ],
  },
  {
    id: "full",
    tier: "Enterprise / Brand",
    name: "Full-Service Brand",
    description:
      "White-glove end-to-end show management for companies and media networks.",
    price: "$1,199",
    cta: "Inquire Now",
    features: [
      "End-to-End Episode Production",
      "Guest Booking & Outreach",
      "Custom Cover Art",
      "Dedicated Growth Management",
    ],
  },
];
