export const site = {
  name: "NETNEST LLC",
  tagline: "Full-Service Podcast Production & Digital Media Studio",
  year: 2026,
  legalUpdated: "October 2026",
  entityType: "Limited Liability Company (LLC)",
  country: "United States",
  address: ["1001 S Main St, Ste 500", "Kalispell, MT 59901", "United States"],
  phone: { display: "+1 (929) 220-2945", tel: "+19292202945" },
  whatsapp: "https://wa.me/19292202945",
  email: "contact@netnestllc.com",
  founder: {
    name: "Shariear Mahabub Shipon",
    title: "Founder & Lead Audio Producer",
    initials: "SM",
  },
  spotify: "https://open.spotify.com/show/7hENrttOg9MuNCJXYixPSW",
  applePodcasts: "https://podcasts.apple.com/us/podcast/id1200361736",
};

export const addressInline = site.address.join(", ");
export const mailto = `mailto:${site.email}`;
export const tel = `tel:${site.phone.tel}`;

export const navLinks = [
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Featured Work" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export const footerLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Featured Work" },
  { href: "/pricing", label: "Pricing" },
  { href: "/reviews", label: "Reviews" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export const legalLinks = [
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms-of-service", label: "Terms of Service" },
  { href: "/refund-policy", label: "Refund & Cancellation Policy" },
  { href: "/copyright-dmca", label: "Copyright & DMCA" },
];
