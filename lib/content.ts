export const services = [
  { title: "Podcast SEO & Audience Growth", text: "Data-driven search optimization across major streaming platforms (Spotify, Apple Podcasts) to drive organic listener discovery." },
  { title: "Content Distribution & Promotion", text: "Strategic release management, show notes optimization, and multi-channel asset syndication." },
  { title: "Social Clips & Audiograms", text: "Short video clips cut from each episode for Instagram, TikTok, YouTube Shorts and LinkedIn." },
  { title: "Guest Booking & Cross-Promotion", text: "Placing hosts as guests on related podcasts and arranging promo swaps with shows in the same niche." },
  { title: "Launch Campaigns", text: "Release plans for new shows: trailer, first episodes, listing setup and launch-week promotion." },
  { title: "Analytics & Reporting", text: "Monthly reports from Spotify for Podcasters and Apple Podcasts Connect, with clear next steps for each release." },
  { title: "Audio Engineering & Post-Production", text: "Full-cycle audio clean-up, mixing, mastering, and sound staging for broadcast-ready episodes." },
  { title: "Show Identity & Branding", text: "Crafting memorable visual identities, cover art, and strategic messaging for podcasts." },
];

export const process = [
  { title: "Show audit", text: "We review your listing, artwork, episode titles and current audience before planning anything." },
  { title: "Campaign plan", text: "A written plan for each release: target listeners, platforms, keywords and timeline." },
  { title: "Promotion", text: "Listing optimization, social clips, newsletter swaps and guest spots on related shows." },
  { title: "Reporting", text: "Monthly reports from Spotify for Podcasters and Apple Podcasts Connect, so you see what moved." },
];

export const whyChooseUs = [
  { title: "Organic growth only", text: "Real listeners through SEO, social and cross-promotion. No bots, no fake streams." },
  { title: "Data-driven approach", text: "Every plan is based on your show's analytics and platform best practices." },
  { title: "Personalized service", text: "Plans built around your niche, audience and goals." },
  { title: "Platform expertise", text: "Hands-on experience with Spotify, Apple Podcasts and YouTube listings." },
  { title: "Transparent reporting", text: "Monthly reports you can check against your own dashboards." },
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
  "Podcast growth & promotion",
  "Data-driven strategies",
  "Cross-platform promotion",
  "Audience engagement",
  "SEO & discoverability",
  "Monetization guidance",
];

export const mission =
  "At NETNEST LLC, our mission is to help podcasters and brands get heard. We combine podcast SEO, social promotion, launch campaigns and data-driven audience growth to put great shows in front of the listeners who will love them, and we report on every step so you always know what's working.";

export const vision =
  "To be the growth partner independent podcasters and brands trust most: a digital agency where creative storytelling meets smart marketing, helping every show we work with build a loyal audience, a recognizable brand and lasting revenue.";


export const heroStats = [
  { value: "Organic Growth", label: "No bots, no fake streams", tone: "text-brand-600" },
  { value: "Data-Driven", label: "Plans built on your show's analytics", tone: "text-navy-900" },
  { value: "Spotify & Apple", label: "Platform-first promotion plus YouTube", tone: "text-ink" },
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
    name: "Starter Growth",
    description: "Ideal for solo hosts who want a cleaner listing and steady discovery on the major platforms.",
    price: "$299",
    cta: "Get Started",
    features: [
      "Podcast listing and show notes SEO optimization",
      "Release management for up to 4 episodes per month",
      "Spotify and Apple Podcasts keyword and category tuning",
      "Monthly performance report",
    ],
  },
  {
    id: "growth",
    tier: "Growth",
    name: "Growth Promotion",
    description: "Complete promotion across search, social and cross-promotion for growing shows.",
    price: "$699",
    badge: "Most Popular Plan",
    cta: "Get Started",
    features: [
      "Everything in Starter Growth",
      "2 social clips or audiograms per episode",
      "Guest booking and promo swaps with related shows",
      "Multi-channel syndication and newsletter swaps",
      "Monthly report with clear next steps",
    ],
  },
  {
    id: "full",
    tier: "Enterprise / Brand",
    name: "Full-Cycle Campaign",
    description: "White-glove launch and promotion management for brands, companies and podcast networks.",
    price: "$1,499",
    cta: "Inquire Now",
    features: [
      "Show launch campaign: trailer, first episodes and launch-week promotion",
      "Dedicated promotion manager and creative direction",
      "Weekly social clips, guest booking and cross-promotion",
      "Audio post-production and show branding support",
      "Full analytics reporting across all platforms",
    ],
  },
];
