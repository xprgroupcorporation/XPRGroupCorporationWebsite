/**
 * All copy and links live here. Edit this file, nothing else, to change text.
 * Keep every line at 12 words or fewer.
 */

export const links = {
  github: "https://github.com/xprgroupcorporation",
  youtube: "https://youtube.com/@XPR_Studio",
  instagram: "https://instagram.com/__.xprstudio",
  discord: "https://discord.gg/YqbkxwRKgW",
  tiktok: "https://www.tiktok.com/@ac4_xpr_studio",
  email: "mailto:xprgroupcorporation@gmail.com",
  /** Easter egg reward. It is a rickroll. */
  reward: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
  medal: "https://medal.tv/u/AC4_XPR_S",
  roblox: "https://www.roblox.com/communities/462498361/XPR-Studio-New",
  masFramework: "https://github.com/xprgroupcorporation/MASFramework",
  snapCursorX: "https://github.com/xprgroupcorporation/SnapCursorX",
} as const;

export const site = {
  name: "XPR Group Corporation™",
  shortName: "XPR",
  title: "XPR Group Corporation™ | Tools and games for Roblox creators",
  description:
    "XPR is an early startup from Thailand making dev tools, plugins and games for Roblox creators.",
  ogAlt: "XPR Group Corporation. Tools and games for Roblox creators.",
  copyright: "© XPR Group Corporation™",
  footerNote: "Early startup from Thailand.",
  logoAlt: "XPR Group Corporation logo",
} as const;

export const nav = [
  { label: "Home", href: "#top" },
  { label: "What we make", href: "#make" },
  { label: "Products", href: "#tools" },
  { label: "Our story", href: "#story" },
  { label: "Join", href: "#join" },
] as const;

/** The three words are the three phases of one formula. */
export const phases = [
  { id: "exotic", word: "Exotic", line: "Thai-inspired pattern, drawn as linework." },
  { id: "passionate", word: "Passionate", line: "Heat and drive behind every build." },
  { id: "revolutionize", word: "Revolutionize", line: "Lock in. Build something new." },
] as const;

/** Intro sequence. Readouts show in order while the rings assemble. */
export const intro = {
  label: "XPR formula intro",
  skip: "Skip intro",
  readouts: ["Calibrating", "Aligning", "Ready"],
  words: ["Exotic", "Passionate", "Revolutionize"],
};

/** Scroll gauge. `at` is the scroll progress (0 to 1) where the level starts. */
export const levels = [
  { id: 1, name: "Exotic", at: 0 },
  { id: 2, name: "Passionate", at: 0.34 },
  { id: 3, name: "Revolutionize", at: 0.68 },
] as const;

/** Each section answers: what is this, who is it for, why care. */
export type Brief = { what: string; who: string; why: string };

/** Every section is a module. This is its label plate. */
export type Mod = { id: string; name: string; status: string; version: string };

export const hero = {
  mod: { id: "MOD-00", name: "Core", status: "Online", version: "v1.0" } satisfies Mod,
  headline: ["We build tools", "and games for", "Roblox creators."],
  words: ["Exotic", "Passionate", "Revolutionize"],
  cta: { label: "Explore XPR", href: "#make" },
  sub: "XPR is an early startup from Thailand making dev tools, plugins and games.",
  ctaPrimary: { label: "Explore Tools", href: "#tools" },
  ctaSecondary: { label: "Join Discord", href: links.discord },
  brief: {
    what: "Dev tools, plugins and games.",
    who: "Roblox developers and players.",
    why: "Ship faster. Play something new.",
  } satisfies Brief,
};

export const make = {
  label: "What we make",
  sub: "Four segments that operate as one system.",
  mod: { id: "MOD-01", name: "What we make", status: "Online", version: "v1.0" } satisfies Mod,
  title: "One group. Many builds.",
  brief: {
    what: "The map of everything XPR builds.",
    who: "Creators who want tools, media and community.",
    why: "See where each project fits.",
  } satisfies Brief,
  hint: "Select a node to open its module.",
  comingSoon: "Details coming soon",
  nodes: [
    {
      id: "alpha",
      code: "A",
      name: "Alpha",
      symbol: "αD",
      full: "Alpha Digital",
      status: "Active",
      headline: "Digital innovation",
      text: "Builds digital products, services and new ideas.",
      areas: ["Games", "Software", "Technology", "Creative media"],
    },
    {
      id: "beta",
      code: "B",
      name: "Beta",
      symbol: "βM",
      full: "Beta Management",
      status: "Active",
      headline: "People and growth",
      text: "Grows our people. Teaches others through camps and courses.",
      areas: ["People development", "Camps and courses", "Internal operations", "Partner network"],
    },
    {
      id: "delta",
      code: "D",
      name: "Delta",
      symbol: "Δ",
      full: "Delta",
      status: "Sealed",
      headline: "",
      text: "",
      areas: [],
    },
    {
      id: "omega",
      code: "O",
      name: "Omega",
      symbol: "Ω",
      full: "Omega",
      status: "Sealed",
      headline: "",
      text: "",
      areas: [],
    },
  ],
};

export type Tool = {
  id: string;
  category: "tools" | "apps" | "games" | "camp";
  plate: string;
  name: string;
  tagline: string;
  benefit: string;
  problem: string;
  features: string[];
  versions: { label: string; value: string }[];
  status: string;
  button: { label: string; href: string };
  locked?: boolean;
};

export const tools = {
  label: "Products",
  sub: "Tools, apps, games and camps.",
  mod: { id: "MOD-02", name: "Tools", status: "Online", version: "v1.0" } satisfies Mod,
  title: "Our products.",
  brief: {
    what: "Open source tools for Roblox work.",
    who: "Roblox developers and automation users.",
    why: "Less setup. More building.",
  } satisfies Brief,
  filters: [
    { id: "all", label: "All" },
    { id: "tools", label: "Tools" },
    { id: "apps", label: "Apps" },
    { id: "games", label: "Games" },
    { id: "camp", label: "Learning Camp" },
  ],
  flipHint: "Select a plate to read its specs.",
  flipFront: "Read specs",
  flipBack: "Back to plate",
  items: [
    {
      id: "mas",
      category: "tools",
      plate: "Plate A",
      name: "MAS Framework",
      tagline: "Modular Architecture Standard.",
      benefit: "Build systems, not spaghetti. For scalable Roblox games.",
      problem: "Roblox projects get messy as they grow.",
      features: ["Roblox dev framework", "Studio plugin included", "Modular by design"],
      versions: [
        { label: "Framework", value: "v2.0.0" },
        { label: "Plugin", value: "v0.9.0L" },
      ],
      status: "Test Release",
      button: { label: "GitHub", href: links.masFramework },
    },
    {
      id: "snap",
      category: "apps",
      plate: "Plate B",
      name: "SnapCursorX",
      tagline: "The Cursor Workflow Engine.",
      benefit: "Visual cursor workflows for Windows 10 and 11. No code.",
      problem: "Basic auto clickers stop at clicking.",
      features: [
        "No-code visual workflows",
        "Goes beyond basic auto clickers",
        "Built for repeatable tasks",
      ],
      versions: [{ label: "Version", value: "v0.9.2+ SE" }],
      status: "Pre-release",
      button: { label: "GitHub", href: links.snapCursorX },
    },
    {
      id: "soon",
      category: "tools",
      plate: "Plate C",
      name: "Sealed",
      tagline: "Something new is coming.",
      benefit: "Something new is coming.",
      problem: "Classified.",
      features: [],
      versions: [],
      status: "Sealed",
      button: { label: "Get notified (Discord)", href: links.discord },
      locked: true,
    },
    ...[1, 2].map((n) => ({
      id: `game${n}`,
      category: "games" as const,
      plate: `Game ${n}`,
      name: `Untitled Game 0${n}`,
      tagline: "Coming soon.",
      benefit: "A new game is on the way.",
      problem: "",
      features: [],
      versions: [],
      status: "Placeholder",
      button: { label: "Follow on Discord", href: links.discord },
    })),
    // Keep Learning Camp last.
    {
      id: "camp",
      category: "camp",
      plate: "Camp",
      name: "Learning Camp",
      tagline: "Short camps and courses.",
      benefit: "Short camps and courses from Nest Camp.",
      problem: "",
      features: [],
      versions: [],
      status: "Coming soon",
      button: { label: "Follow on Discord", href: links.discord },
    },
  ] as Tool[],
};

/**
 * Learning Camp event. While `live` is true, a "!" appears on the Learning Camp
 * filter and card, and the card shows a status bar. Set `stage` to the current
 * step in `stages` (0 is the first). Then rebuild.
 */
export const campEvent = {
  live: false,
  title: "Camp event name",
  stages: ["Announced", "Sign-up", "Running", "Wrap-up"],
  stage: 1,
};

export const story = {
  label: "Why XPR",
  branches: [
    {
      id: "studio",
      name: "XPR Studio™",
      segment: "Alpha",
      text: "Where we build, experiment and share our technology.",
      tags: ["Software", "Games", "Plugins and tools", "Creative media"],
      logo: "/assets/studio-mark.webp",
    },
    {
      id: "nest",
      name: "Nest Camp",
      segment: "Beta",
      text: "Short camps and courses that share what we learn.",
      tags: ["Learning", "Community", "Collaboration"],
      logo: "/assets/mark-gear.webp",
    },
  ],
  sub: "An early startup from Thailand. Not yet a registered company.",
  mod: { id: "MOD-04", name: "Story", status: "Running", version: "v1.0" } satisfies Mod,
  title: "Our story.",
  brief: {
    what: "How XPR started and where it goes.",
    who: "Players, devs and future teammates.",
    why: "Know who is behind the tools.",
  } satisfies Brief,
  drag: "Drag sideways to move through the timeline.",
  steps: [
    { year: "2019", title: "A small group of gamers", text: "Building things in Roblox." },
    { year: "2024", title: "Team reform", text: "We started to lock in." },
    { year: "Now", title: "Getting established", text: "Early startup, taking flight toward the future." },
  ],
  values: [
    { name: "Exotic", focus: "Thinking", text: "Creativity and unique ideas." },
    { name: "Passionate", focus: "Execution", text: "Dedicated work and processes." },
    { name: "Revolutionize", focus: "Creations", text: "Innovative and impactful outcomes." },
  ],
  endLine: "Small team. Big plans.",
};

export const join = {
  label: "Contact & official links",
  sub: "Welcome to the XPR Society!",
  mod: { id: "MOD-05", name: "Join", status: "Open", version: "v1.0" } satisfies Mod,
  title: "Join XPR.",
  brief: {
    what: "Four ways to join XPR.",
    who: "Developers, players, supporters, everyone.",
    why: "Pick one. Switch any time.",
  } satisfies Brief,
  cardAlt: "XPR Group Corporation business card",
  groups: [
    {
      title: "Join us",
      links: [
        { id: "discord", label: "Discord", href: links.discord },
        { id: "roblox", label: "Roblox group", href: links.roblox },
      ],
    },
    {
      title: "XPR Studio socials",
      links: [
        { id: "youtube", label: "YouTube", href: links.youtube },
        { id: "tiktok", label: "TikTok", href: links.tiktok },
        { id: "instagram", label: "Instagram", href: links.instagram },
        { id: "medal", label: "Medal", href: links.medal },
      ],
    },
    {
      title: "Official",
      links: [
        { id: "github", label: "GitHub", href: links.github },
        { id: "mail", label: "Contact us: xprgroupcorporation@gmail.com", href: links.email },
      ],
    },
  ],
};

export const game = {
  gaugeLabel: "Page progress",
  counterLabel: "Found",
  counterHint: "Hidden glyph fragments: find all 3.",
  collectibleLabel: "Hidden glyph fragment. Select to collect.",
  foundToast: ["Fragment 1 of 3 found.", "Fragment 2 of 3 found.", "Fragment 3 of 3 found."],
  alreadyFound: "Already collected.",
  egg: {
    kicker: "Formula complete",
    title: "All 3 found.",
    text: "The formula is whole. Your reward is ready.",
    cta: "Claim reward",
    close: "Close",
    reset: "Reset hunt",
  },
};
