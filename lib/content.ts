export const services = [
  { title: "End-to-End Podcast Production", text: "Concept development, scripting, voice production and complete episode creation, from first idea to finished show." },
  { title: "Audio Engineering & Mastering", text: "Background noise removal, voice clarity, sound design and background music balancing (music ducking), mastered to platform loudness standards." },
  { title: "Multi-Platform Distribution & RSS Management", text: "Feed setup on Spotify, Apple Podcasts, Libsyn, Spreaker and Podbean, plus dynamic ad-slot configuration (pre-roll, mid-roll, post-roll)." },
  { title: "Podcast SEO & Organic Growth", text: "Episode title and description optimization for search on every major platform, building a real, organic audience." },
];

export const process = [
  { title: "Discovery & concept", text: "We review your goals, audience and format, then shape the show concept and episode plan." },
  { title: "Scripting & recording", text: "Episode outlines, scripts and voice production, recorded or produced to a consistent standard." },
  { title: "Editing & mastering", text: "Noise removal, voice clarity, sound design, music ducking and loudness mastering for every episode." },
  { title: "Publishing & growth", text: "RSS setup, distribution to Spotify, Apple Podcasts and other hosts, ad-slot configuration and episode SEO." },
];

export const whyChooseUs = [
  { title: "Production under one roof", text: "Scripting, voice, editing, mastering and distribution handled by one team." },
  { title: "Broadcast-ready audio", text: "Clean, balanced episodes mastered to platform loudness standards." },
  { title: "Platform expertise", text: "Hands-on with Spotify, Apple Podcasts, Libsyn, Spreaker and Podbean feeds." },
  { title: "Organic growth only", text: "Episode SEO and real listeners. No bots, no fake streams." },
  { title: "Clear deliverables", text: "Fixed monthly packages with defined episode counts and turnaround." },
  { title: "Registered US business", text: "NETNEST LLC, with a registered US office and written agreements." },
];

export const shows = [
  {
    id: "almost-tomorrow",
    category: "History",
    title: "Almost Tomorrow",
    text: "Stories set just past the edge of today, exploring the near future, the choices that shape it, and the people living through the change.",
    spotify: "https://open.spotify.com/show/7hENrttOg9MuNCJXYixPSW",
  },
  {
    id: "jaxon-ember-loves-adventure",
    category: "History/Adventure",
    title: "Jaxon Ember Loves Adventure",
    text: "Join Jaxon Ember on imaginative adventures full of exploration, courage, and curiosity: story-driven episodes for young listeners and their families.",
    spotify: "https://open.spotify.com/show/4xC8wCn48qEmnPGJS9tPqk",
  },
  {
    id: "syllabus-survival",
    category: "Education",
    title: "Syllabus Survival",
    text: "Honest advice for getting through school: study strategies, time management, and real talk to help students survive the syllabus and thrive beyond it.",
    spotify: "https://open.spotify.com/show/5NF4EwafPqk0fNx06NXXjo",
  },
];

export const reviews = [
  { quote: "They rewrote our listing and episode titles, and listeners finally started finding the show by search.", name: "Dana Whitfield", role: "Host, The Creator Signal", country: "United States", initials: "DW", tint: 0 },
  { quote: "Our launch week was planned down to the trailer and the first three episodes. Nothing was left to chance.", name: "Marcus Bell", role: "Founder, Studio Notes", country: "Canada", initials: "MB", tint: 1 },
  { quote: "The social clips look like they were made by someone who actually listened to the episode.", name: "Priya Nair", role: "Producer, Voices Unscripted", country: "United Kingdom", initials: "PN", tint: 2 },
  { quote: "They booked me on three related shows in one season, and each guest spot brought new listeners to ours.", name: "Tom Alvarez", role: "Host, The Creator Signal", country: "United States", initials: "TA", tint: 3 },
  { quote: "The monthly report is plain and honest. I can see what moved and what did not.", name: "Hannah Roe", role: "Co-host, Studio Notes", country: "Australia", initials: "HR", tint: 0 },
  { quote: "One team handled our distribution, our promo swaps and our artwork, so we could just keep recording.", name: "Ian Cho", role: "Host, Voices Unscripted", country: "United States", initials: "IC", tint: 1 },
  { quote: "They cleaned up our show description and category choices, and the listing finally reads the way the show sounds.", name: "Lachlan Pryor", role: "Host, Off the Grid Radio", country: "Australia", initials: "LP", tint: 2 },
  { quote: "They found guests who fit our audience and set up swaps with two neighbouring shows. It felt like a real partnership.", name: "Katrin Vogel", role: "Producer, Klartext Talk", country: "Germany", initials: "KV", tint: 3 },
  { quote: "Every month I get a clear summary of what we did and what comes next. No jargon, no guessing.", name: "Jordan Ellis", role: "Founder, Small Batch Stories", country: "United States", initials: "JE", tint: 0 },
];

export const team = [
  { name: "Jhon Auther", role: "Podcast Promotion Expert", initials: "JA", tint: 1 },
  { name: "Shohagata", role: "Podcast Promotion Expert", initials: "S", tint: 0 },
  { name: "Eric Rayan", role: "Podcast Promotion Expert", initials: "ER", tint: 1 },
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
  { value: "End-to-End", label: "From concept to published episode", tone: "text-brand-600" },
  { value: "Studio-Grade Audio", label: "Noise removal, mixing & mastering", tone: "text-navy-900" },
  { value: "Multi-Platform", label: "Spotify, Apple Podcasts, Libsyn & more", tone: "text-ink" },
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
    description: "For hosts who record their own episodes and need clean, professional editing.",
    price: "$299",
    cta: "Get Started",
    features: [
      "Audio editing for up to 4 episodes per month",
      "Background noise reduction and voice clarity",
      "Loudness leveling and mastering",
      "Basic episode SEO (titles and descriptions)",
    ],
  },
  {
    id: "growth",
    tier: "Growth",
    name: "Growth Studio",
    description: "Full production for growing shows publishing weekly or more.",
    price: "$599",
    badge: "Most Popular Plan",
    cta: "Get Started",
    features: [
      "Full production for up to 8 episodes per month",
      "Script and outline assistance",
      "Sound design and music ducking",
      "Multi-platform publishing (Spotify, Apple Podcasts, Libsyn and more)",
      "Dynamic ad-slot setup (pre-roll, mid-roll, post-roll)",
    ],
  },
  {
    id: "full",
    tier: "Enterprise / Brand",
    name: "Full-Service Brand",
    description: "A dedicated production and growth team for brands and podcast networks.",
    price: "$1,199",
    cta: "Inquire Now",
    features: [
      "Unlimited strategy consultations",
      "Guest research and booking",
      "Full production for every episode",
      "Custom cover art and show branding",
      "Dedicated growth management and episode SEO",
    ],
  },
];
