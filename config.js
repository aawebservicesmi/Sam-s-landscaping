// ============================================================
// BUSINESS CONFIG — SAM'S LANDSCAPING
// ============================================================

const CONFIG = {
  // ----------------------------------------------------------
  // THEME
  // ----------------------------------------------------------
  theme: "home_services",

  // ----------------------------------------------------------
  // BUSINESS BASICS
  // ----------------------------------------------------------
  business: {
    name: "Sam's Landscaping",
    shortName: "Sam's Landscaping",
    tagline: "Professional Tree Care & Landscaping Services",
    description:
      "Sam's Landscaping provides expert tree trimming, removal, stump grinding, and comprehensive landscaping maintenance for residential and commercial clients in Sterling Heights, Michigan.",
    type: "service",
    founded: "",
  },

  // ----------------------------------------------------------
  // COLORS & FONTS
  // ----------------------------------------------------------
  branding: {
    primaryColor: "#2e7d32", // forest green
    secondaryColor: "#66bb6a", // light green
    accentColor: "#ffeb3b", // yellow accent
    textDark: "#1f2937",
    textLight: "#f9fafb",
    bgLight: "#f1f8e9",
    fontHeading: "Roboto",
    fontBody: "Open Sans",
  },

  // ----------------------------------------------------------
  // CONTACT INFO
  // ----------------------------------------------------------
  contact: {
    phone: "",
    phoneRaw: "",
    email: "",
    address: {
      street: "2921 Charity Dr",
      city: "Sterling Heights",
      state: "MI",
      zip: "",
    },
    website: "",
    mapsEmbed: "",
  },

  // ----------------------------------------------------------
  // HOURS
  // ----------------------------------------------------------
  hours: [
    { days: "Monday – Friday", time: "8:00 AM – 5:00 PM" },
    { days: "Saturday", time: "Closed" },
    { days: "Sunday", time: "Closed" },
  ],

  // ----------------------------------------------------------
  // ASSETS
  // ----------------------------------------------------------
  assets: { heroVideo: "" },

  // ----------------------------------------------------------
  // PRELOADER
  // ----------------------------------------------------------
  preloader: { text: "Preparing your green space...", logoText: "SL" },

  // ----------------------------------------------------------
  // NAVIGATION
  // ----------------------------------------------------------
  navigation: [
    { label: "Home", href: "#home", isAnchor: true },
    { label: "Services", href: "#services", isAnchor: true },
    { label: "About", href: "#story", isAnchor: true },
    { label: "Contact", href: "#contact", isAnchor: true },
  ],

  // ----------------------------------------------------------
  // HERO SECTION
  // ----------------------------------------------------------
  hero: {
    taglineWords: ["Tree", "Care", "Landscaping", "Expertise"],
    title: "Sam's Landscaping",
    titleEmoji: "🌳",
    description:
      "Expert tree services and landscaping maintenance to keep your property beautiful and safe.",
    stats: [
      { number: 0, label: "Reviews" },
      { number: 0, label: "Rating" },
    ],
    primaryBtn: { label: "Request a Quote", href: "#contact" },
    secondaryBtn: { label: "Our Services", href: "#services" },
    scrollText: "Scroll to learn more",
  },

  // ----------------------------------------------------------
  // FEATURED SERVICES
  // ----------------------------------------------------------
  featured: {
    enabled: true,
    subtitle: "Our Services",
    heading: "Tree Care & Landscaping Solutions",
    description:
      "From tree trimming and removal to lawn care and seasonal clean‑ups, we handle all aspects of outdoor maintenance.",
    ctaLabel: "Get a Quote →",
    ctaHref: "#contact",
    items: [
      {
        name: "Tree Trimming",
        description: "Precision trimming to promote healthy growth.",
        badge: "",
      },
      {
        name: "Tree Removal",
        description: "Safe removal of hazardous or unwanted trees.",
        badge: "",
      },
      {
        name: "Stump Grinding",
        description: "Complete removal of stumps for a clean landscape.",
        badge: "",
      },
    ],
  },

  // ----------------------------------------------------------
  // EXPERIENCE / PROCESS SECTION
  // ----------------------------------------------------------
  experience: {
    enabled: true,
    subtitle: "Our Process",
    heading: "Safety, Quality, Efficiency",
    badgeNumber: "01",
    badgeText: "Professional Service",
    imageAlt: "Landscaping crew at work",
    features: [
      {
        icon: "🪓",
        title: "Expert Team",
        description: "Certified arborists and skilled landscapers.",
      },
      {
        icon: "⚙️",
        title: "Modern Equipment",
        description: "State‑of‑the‑art tools for precise work.",
      },
      {
        icon: "🌱",
        title: "Eco‑Friendly Practices",
        description: "Sustainable methods and native plant selection.",
      },
      {
        icon: "⏱️",
        title: "Timely Service",
        description: "Prompt scheduling and project completion.",
      },
    ],
  },

  // ----------------------------------------------------------
  // STORY / ABOUT SECTION
  // ----------------------------------------------------------
  story: {
    enabled: true,
    subtitle: "Our Story",
    heading: "Local Roots, Professional Growth",
    paragraphs: [
      "Sam's Landscaping was founded to provide reliable tree and landscaping services to the Sterling Heights community. Our team combines local knowledge with industry expertise.",
      "We prioritize safety, customer satisfaction, and environmental stewardship in every project.",
    ],
    quote: "'A well‑maintained landscape reflects a well‑cared‑for home.'",
    quoteTranslation:
      "We care for your outdoor spaces as if they were our own.",
    pullQuote: "We turn yards into thriving green spaces.",
    pullQuoteAuthor: "Sam's Landscaping Team",
    ctaLabel: "Contact Us",
    ctaHref: "#contact",
  },

  // ----------------------------------------------------------
  // OFFERINGS / CTA CARDS
  // ----------------------------------------------------------
  offerings: {
    enabled: true,
    subtitle: "What We Offer",
    heading: "Services & Maintenance",
    cards: [
      {
        emoji: "🌲",
        title: "Tree Services",
        body: "Trimming, removal, and health assessments.",
        ctaLabel: "Learn More →",
        ctaHref: "#services",
      },
      {
        emoji: "🏡",
        title: "Landscaping",
        body: "Lawn care, planting, and seasonal clean‑ups.",
        ctaLabel: "Learn More →",
        ctaHref: "#services",
      },
      {
        emoji: "🧹",
        title: "Maintenance Plans",
        body: "Regular upkeep to keep your property pristine.",
        ctaLabel: "Learn More →",
        ctaHref: "#services",
      },
    ],
  },

  // ----------------------------------------------------------
  // REVIEW BANNER
  // ----------------------------------------------------------
  pressQuote: {
    enabled: true,
    quote: "Professional, reliable, and thorough tree care.",
    source: "Satisfied Customer",
    stars: 5,
  },

  // ----------------------------------------------------------
  // SPECIALS / PROMOS
  // ----------------------------------------------------------
  specials: {
    enabled: true,
    emoji: "💲",
    items: [
      {
        label: "Free Consultation",
        detail: "First visit free for new clients",
      },
      { label: "Seasonal Discount", detail: "10% off spring clean‑up" },
    ],
  },

  // ----------------------------------------------------------
  // FOOTER
  // ----------------------------------------------------------
  footer: {
    tagline: "Sam's Landscaping — Your Green Space Experts",
    copyright: "All rights reserved.",
    links: [
      { label: "Home", href: "index.html" },
      { label: "Services", href: "#services" },
      { label: "About", href: "#story" },
      { label: "Contact", href: "#contact" },
    ],
  },
};

// ============================================================
// END OF CONFIG
// ============================================================
