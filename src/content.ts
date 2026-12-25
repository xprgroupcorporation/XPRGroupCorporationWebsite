/**
 * All copy and links live here, in English. The Thai lines are in thai.ts:
 * change a line here, then change it there too.
 * Keep every line at 12 words or fewer.
 */
import { thai } from "./thai";

/** Add-ons for MAS. Separate downloads, not part of the framework, none released yet. */
/** Shown under every music product */
export const humanMade = "Human-made music. No generative AI.";

export const masAddons = {
  label: "Optional · Work in progress",
  title: "Add a whole system.",
  sub: "Separate downloads. MAS works fine without any of them.",
  note: "In development. Screenshots and downloads will come later.",
  items: [
    { id: "simulator", name: "SimulatorKit", text: "Taps, upgrades, worlds, rebirths, daily rewards." },
    { id: "tycoon", name: "TycoonKit", text: "Plots, droppers, conveyors, upgraders, buy buttons." },
    { id: "pet", name: "PetKit", text: "Eggs with odds, inventory, pets that follow you." },
    { id: "farm", name: "FarmKit", text: "Seeds, growing, harvesting, selling." },
    { id: "hangout", name: "HangoutKit", text: "Claimable houses, roles, teleport menu." },
    { id: "rpg", name: "RPGKit", text: "Mobs, melee, XP, levels, gold." },
    { id: "fps", name: "FPSKit", text: "Guns, reload, aim, hitmarkers, kill feed, teams." },
    { id: "projectile", name: "ProjectileService", text: "Bullets, hit detection, damage falloff, explosions." },
  ],
};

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
  /** The MAS Framework website (its own site). */
  masSite: "https://masframework.xprgroupcorporation.workers.dev/",
  snapCursorX: "https://github.com/xprgroupcorporation/SnapCursorX",
  /** Payhip store: paid downloads. */
  store: "https://payhip.com/XPRWorkshop",
  xcsl: "https://github.com/xprgroupcorporation/XCSL",
  musicLicense: "https://canva.link/kklsg1jpgoz7mzf",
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
  { label: "About us", href: "#about" },
  { label: "What we make", href: "#make" },
  { label: "Products", href: "#tools" },
  { label: "Our story", href: "#story" },
  { label: "Join", href: "#join" },
] as const;

/** Pages with their own address. Shown after the sections in the menu and the footer. */
export const pages = [{ label: "Careers", href: "/careers" }] as const;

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
  cta: { label: "Explore XPR", href: "#about" },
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
  sub: "XPR works in four segments. Two are active today.",
  mod: { id: "MOD-01", name: "What we make", status: "Online", version: "v1.0" } satisfies Mod,
  title: "One group, many builds.",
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
      live: true,
      status: "Active",
      headline: "Digital products",
      text: "Makes our digital products and services.",
      areas: ["Games", "Software", "Technology", "Creative media"],
    },
    {
      id: "beta",
      code: "B",
      name: "Beta",
      symbol: "βM",
      full: "Beta Management",
      live: true,
      status: "Active",
      headline: "People and learning",
      text: "Looks after our team and teaches others through camps and courses.",
      areas: ["People development", "Camps and courses", "Internal operations", "Partner network"],
    },
    {
      id: "delta",
      code: "D",
      name: "Delta",
      symbol: "Δ",
      full: "Delta",
      live: false,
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
      live: false,
      status: "Sealed",
      headline: "",
      text: "",
      areas: [],
    },
  ],
};

export type Tool = {
  id: string;
  category: "tools" | "games" | "music" | "license" | "camp";
  plate: string;
  name: string;
  tagline: string;
  benefit: string;
  problem: string;
  features: string[];
  /** Extra pictures and text, opened by pressing the product picture. */
  details?: {
    about: string;
    points: { title: string; text: string }[];
    note?: string;
    gallery: { src: string; caption: string; /** Draws a diagram in code instead of a picture. */ diagram?: "mas-flow" | "mas-addons" }[];
  };
  versions: { label: string; value: string }[];
  /** A second button, shown first: the product's own website or one it is built on. */
  site?: { label: string; href: string };
  status: string;
  button: { label: string; href: string };
  locked?: boolean;
};

/** `video` is the YouTube video whose thumbnail is used as the cover. */
export const albums = [
  // The first album is the featured one. For each preview, put the cut audio file
  // in public/audio/ and write its path in `preview` (for example "/audio/nh2.mp3").
  { id: "newhope2", name: "New Hope OST #2", series: "Project: New Hope.", tracks: "1 track", list: "PLrA1Jetz_rNpqVpuqnbi2orLU4jQnxpPl", video: "GN2IxcfEP6o", track: "6.1.12.12.5.14\\\\Blätter⇒満月", preview: "" },
  { id: "newhope1", name: "New Hope OST #1", series: "Project: New Hope.", tracks: "6 tracks", list: "PLrA1Jetz_rNo3qNYTpjNtBJEulelgLoPQ", video: "GwGIh9cXPiA", track: "行く~Jägǝи'из/нölłe", preview: "" },
  { id: "epicx", name: "Epic World Extra", series: "[RPG] Epic World soundtrack.", tracks: "2 extra tracks", list: "PLrA1Jetz_rNqsFYjzkRWr_IwqMH6zBJuw", video: "qaJ7Gxg1NtA", track: "CUЯVED//F@TΣ ᐸAltVerᐳ", preview: "" },
  { id: "epic1", name: "Epic World OST #1", series: "[RPG] Epic World soundtrack.", tracks: "6 tracks", list: "PLrA1Jetz_rNrp4CgW72RcHf7bkhe9t-DS", video: "eo5fNqm8Gkw", track: "ɓₑყσɳd//тнє'DαякηƏss", preview: "" },
];

export const tools = {
  label: "Products",
  sub: "Digital products, games, music, licenses and camps.",
  mod: { id: "MOD-02", name: "Tools", status: "Online", version: "v1.0" } satisfies Mod,
  title: "Our products.",
  brief: {
    what: "Open source tools for Roblox work.",
    who: "Roblox developers and automation users.",
    why: "Less setup. More building.",
  } satisfies Brief,
  filters: [
    { id: "all", label: "All" },
    { id: "tools", label: "Digital Product" },
    { id: "games", label: "Games" },
    { id: "music", label: "Music" },
    { id: "license", label: "License" },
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
      benefit: "A framework that keeps big Roblox games organized.",
      problem: "Roblox projects get messy as they grow.",
      features: ["COP & OOP hybrid", "Modular design", "Services", "Multi-place sync", "Extensible"],
      versions: [
        { label: "Framework", value: "v2.0.0" },
        { label: "Plugin", value: "v0.9.0L" },
      ],
      status: "Test Release",
      site: { label: "Website", href: links.masSite },
      button: { label: "GitHub", href: links.masFramework },
      details: {
        about:
          "MAS stands for Modular Architecture Standard. It is a framework for building Roblox games in an organized way, with tools and basic systems included. It gives you a good foundation to grow from, for projects small and large. AOT: New Hope V3 and Shattered Memories are both built on it.",
        points: [
          { title: "COP & OOP hybrid", text: "MAS mixes component-oriented programming (COP) and object-oriented programming (OOP). Build features from parts that fit together, and use classes where they make the code clearer." },
          { title: "Modular design", text: "A clear structure that is easy to build on and extend. Code is split into small modules, each with one job." },
          { title: "Services", text: "The basic systems are already built and ready to use." },
          { title: "Multi-place sync", text: "Keep systems in sync across places and update them from one point." },
          { title: "Extensible", text: "Add features and add-ons flexibly as your game grows." },
          { title: "Studio plugin", text: "MAS Framework Tool Lite is a Roblox Studio plugin that checks your project, adds templates and exports it." },
        ],
        gallery: [
          { src: "/assets/mas-logo.webp", caption: "MAS Framework logo" },
          { src: "/assets/mas/plugin.webp", caption: "MAS Framework Tool Lite, the Studio plugin" },
          { src: "", caption: "How MAS starts a game", diagram: "mas-flow" },
          { src: "", caption: "Optional add-ons (WIP)", diagram: "mas-addons" },
          { src: "/assets/shattered/codebase.webp", caption: "Code structure in Shattered Memories" },
        ],
      },
    },
    {
      id: "snap",
      category: "tools",
      plate: "Plate B",
      name: "SnapCursorX",
      tagline: "A Cursor Workflow Engine.",
      benefit: "Build mouse and keyboard workflows in a visual window. No scripting.",
      problem: "",
      features: ["Single Mode", "Simple auto-clicker", "Sandbox Mode"],
      versions: [{ label: "Version", value: "v0.9.2+ SE" }],
      status: "Pre-release",
      button: { label: "GitHub", href: links.snapCursorX },
      details: {
        about:
          "A Windows desktop app for building and managing workflows that control the mouse and keyboard. It cuts down repetitive work and repeated actions in games, and you don't write any script. It was our first step into software outside Roblox, and our first program shared on GitHub.",
        points: [
          { title: "Single Mode", text: "A simple auto-clicker for quick jobs." },
          { title: "Sandbox Mode", text: "Build a workflow in an editor, step by step." },
          { title: "Flexible config", text: "Adjust each setting the way you want." },
          { title: "Load and save", text: "Save a workflow and load it again later." },
        ],
        note: "For Windows 10 and 11.",
        gallery: [
          { src: "/assets/snapcursorx/menu.webp", caption: "Home" },
          { src: "/assets/snapcursorx/setup.webp", caption: "New setup: Single Mode or Sandbox Mode" },
          { src: "/assets/snapcursorx/single.webp", caption: "Single Mode: timing and execute modes" },
          { src: "/assets/snapcursorx/sandbox.webp", caption: "Sandbox Mode: markers in the editor" },
          { src: "/assets/snapcursorx/settings.webp", caption: "Settings and keybinds" },
        ],
      },
    },
    {
      id: "nhgame",
      category: "games",
      plate: "Game",
      name: "AOT: New Hope V3",
      tagline: "Action RPG on Roblox.",
      benefit: "Swing on grappling gear and take down giants with your team.",
      problem: "",
      features: ["Physics-based grappling", "Gear you can build", "Built on MAS Framework"],
      site: { label: "MAS website", href: links.masSite },
      versions: [{ label: "Alpha", value: "v3.4.0" }],
      status: "Open Alpha",
      button: { label: "Play on Roblox", href: "https://www.roblox.com/games/126459694544898/AOT-New-Hope-V3" },
      details: {
        about:
          "Our Roblox game, rebuilt as V3. V1 passed 1,000,000 visits and had a community that ran its own events. Work stopped when the account behind it was hacked. V3 keeps what made V1 fun, with better systems and a bigger world.",
        points: [
          { title: "MDME grappling", text: "Multi-Directional Maneuver Equipment (MDME) fires hooks and swings you through the air. The game simulates momentum, torque, tension and drag, so you can control each swing." },
          { title: "Gear building", text: "Each part has its own stats and traits, and some are used differently. Collect and upgrade parts, then build a set that suits how you play." },
          { title: "Modes", text: "Freedom Mode is an open world with quests and missions. Adventure Mode is coming soon." },
          { title: "Now in Alpha", text: "We are working on gear, new maps, and the world and story of Thalverra Island." },
        ],
        note: "Inspired by Attack on Titan. A fan-made game, not affiliated with or endorsed by Kodansha.",
        gallery: [
          { src: "/assets/newhope/v3-keyart.webp", caption: "V3: key art" },
          { src: "/assets/newhope/v3-alpha.webp", caption: "V3: alpha thumbnail" },
          { src: "/assets/newhope/v3-combat.webp", caption: "V3: combat" },
          { src: "/assets/newhope/v3-grapple.webp", caption: "V3: grappling in the rain" },
          { src: "/assets/newhope/v3-camp.webp", caption: "V3: camp" },
          { src: "/assets/newhope/v3-inventory.webp", caption: "V3: inventory" },
          { src: "/assets/newhope/v1-keyart.webp", caption: "V1: first thumbnail" },
          { src: "/assets/newhope/cover.webp", caption: "Key art from V1" },
          { src: "/assets/newhope/v3-town.webp", caption: "V1: town" },
          { src: "/assets/newhope/v1-flight.webp", caption: "V1: flying along the wall" },
          { src: "/assets/newhope/v1-gathering.webp", caption: "V1: community gathering" },
          { src: "/assets/newhope/v1-event.webp", caption: "V1: community event" },
          { src: "/assets/newhope/v1-stats.webp", caption: "V1: Roblox page numbers" },
        ],
      },
    },
    {
      id: "shattered",
      category: "games",
      plate: "Game",
      name: "Shattered Memories",
      tagline: "Horror puzzle, point and click.",
      benefit: "Wake in an abandoned school with a light you don't remember picking up.",
      problem: "",
      features: ["Dark 3D in black and white", "Choices change the ending", "Built on MAS Framework"],
      site: { label: "MAS website", href: links.masSite },
      versions: [],
      status: "Demo",
      button: { label: "Play the demo", href: "https://www.roblox.com/games/116698135406805/Shattered-Memory" },
      details: {
        about:
          "A horror puzzle game set in a ruined school. You read notes in your own handwriting and work out what you chose to forget.",
        points: [
          { title: "Point and click", text: "Click markers on the floor to walk, aim your flashlight with the mouse, and pick up what you need to get further." },
          { title: "Something is watching", text: "Keep your light on it, or get away and hide." },
          { title: "Your choices", text: "What you answer, open and remember changes how the chapter ends." },
          { title: "The demo", text: "Memory 1, the first chapter." },
        ],
        note: "Flashing lights and loud sounds. A new version is in progress.",
        gallery: [
          { src: "/assets/shattered/cover.webp", caption: "Gameplay demo title" },
          { src: "/assets/shattered/menu.webp", caption: "Main menu" },
          { src: "/assets/shattered/codebase.webp", caption: "Code structure on MAS Framework" },
        ],
      },
    },
    // Albums from the XPR Studio YouTube channel.
    ...albums.map((a) => ({
      id: a.id,
      category: "music" as const,
      plate: "Album",
      name: a.name,
      tagline: a.series,
      benefit: `${a.tracks} on the XPR Studio YouTube channel.`,
      problem: "",
      features: [],
      versions: [],
      status: a.id === albums[0].id ? "Featured album" : "Album",
      button: { label: "Play on YouTube", href: `https://www.youtube.com/playlist?list=${a.list}` },
    })),
    {
      id: "xcsl",
      category: "license",
      plate: "License",
      name: "XCSL",
      tagline: "XPR Community Source License.",
      benefit: "You can study, change and share the code. The creator decides on commercial use.",
      problem: "",
      features: ["Source available", "Attribution required", "Not OSI open source"],
      versions: [{ label: "Version", value: "1.1" }],
      status: "Source license",
      button: { label: "GitHub", href: links.xcsl },
    },
    {
      id: "musiclicense",
      category: "license",
      plate: "License",
      name: "Music License",
      tagline: "Free music for your videos.",
      benefit: "Use it in your videos and keep what you earn. Please credit us and keep it friendly.",
      problem: "",
      features: ["Free with credit", "Monetizing welcome", "Please don't re-upload"],
      versions: [{ label: "Version", value: "1.7" }],
      status: "Music license",
      button: { label: "Read license", href: links.musicLicense },
    },
    // Keep Learning Camp last.
    {
      id: "camp",
      category: "camp",
      plate: "Camp",
      name: "Learning Camp",
      tagline: "Short camps and courses.",
      benefit: "Nest Camp will share the details here and on Discord.",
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

/** XPR Group Corporation is the goal (our vision); the branches carry out the mission today. */
export const about = {
  label: "Who we are",
  title: "About us.",
  sub: "Where we are headed, and how we get there.",
  goal: {
    label: "Our vision and goal",
    name: "XPR Group Corporation™",
    text: "Think differently, give it everything, and build something better than before.",
  },
  todayLabel: "Today · two branches",
  branches: [
    { id: "studio", segment: "αD", name: "XPR Studio™", text: "Makes games, tools, music and other digital products.", logo: "/assets/studio-mark.webp" },
    { id: "nest", segment: "βM", name: "Nest Camp", text: "Grows people through camps, courses and networks.", logo: "/assets/mark-gear.webp" },
  ],
  profileTitle: "Company profile",
  profile: [
    { label: "Started", value: "2024" },
    { label: "Based in", value: "Thailand" },
    { label: "Stage", value: "Early startup, not yet registered" },
    { label: "Now", value: "Building products, marketing, repositioning and starting research" },
    { label: "Contact", value: "xprgroupcorporation@gmail.com" },
  ],
} as const;

export const story = {
  label: "Our journey",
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
    { year: "2019", title: "XD Play Roblox", text: "A Roblox group for gamers." },
    { year: "2022", title: "XPR Studio", text: "Renamed when New Hope began." },
    { year: "2024", title: "XPR Group Corporation™", text: "We regrouped and locked in." },
    { year: "Now", title: "Starting research", text: "Wings open. Flight to something better." },
  ],
  values: [
    { name: "Exotic", focus: "Thinking", text: "Ideas that look and feel different." },
    { name: "Passionate", focus: "Execution", text: "Careful work, carried through to the end." },
    { name: "Revolutionize", focus: "Creations", text: "New things that people can use." },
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
  /** The business card is the door to the careers page. */
  card: {
    label: "Work with us",
    title: "This card could be yours.",
    text: "Have an idea, or want to make something together? Say hello.",
    cta: "Open the card",
    href: "/careers",
  },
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
        { id: "store", label: "Payhip store", href: links.store },
        { id: "mas", label: "MAS website", href: links.masSite },
        { id: "mail", label: "Contact us: xprgroupcorporation@gmail.com", href: links.email },
      ],
    },
  ],
};

/** A job that is open right now. */
export type Opening = { title: string; text: string };

/** The careers page (/careers). */
export const careers = {
  meta: {
    title: "Careers | XPR Group Corporation™",
    description: "See the kinds of work we do at XPR and tell us about yourself. We are not recruiting for specific roles yet.",
  },
  sections: [
    { label: "Careers", href: "#careers" },
    { label: "The work", href: "#work" },
    { label: "Say hello", href: "#hello" },
  ],
  back: "Home",
  /** Hiring? Add jobs here, like { title: "UI designer", text: "Menus for our Roblox games." }. The page changes by itself. */
  openings: [] as Opening[],
  hero: {
    label: "Careers",
    title: ["We kept", "a seat empty."],
    closed: "No specific roles yet. All skills welcome.",
    open: "Open roles",
    text: "Find the work that fits you, then tell us about yourself.",
    cta: "Message us",
    more: "See the work",
    seat: "You?",
  },
  work: {
    label: "The work",
    title: "Where would you fit?",
    sub: "The kinds of work we want to meet people in. Pick yours and say hello.",
    cta: "Message us about this",
    /** Each `id` has its own symbol in careers-sigil.tsx. The dial is cut in two halves, so give both
     *  segments the same number. */
    groups: [
      {
        letter: "α",
        name: "Alpha Digital",
        title: "Make",
        fields: [
          { id: "code", name: "Code", text: "Roblox games, plugins and tools." },
          { id: "art", name: "3D and VFX", text: "Models, maps, effects and animation." },
          { id: "design", name: "Design", text: "Game UI, websites and visuals." },
          { id: "sound", name: "Music", text: "Human-made tracks and sound." },
          { id: "content", name: "Content", text: "Videos, clips and posts." },
          { id: "test", name: "Testing", text: "Break things, then tell us how." },
        ],
      },
      {
        letter: "β",
        name: "Beta Management",
        title: "Grow",
        fields: [
          { id: "marketing", name: "Marketing", text: "Help the right people find our work." },
          { id: "sales", name: "Sales", text: "Talk to customers and sell directly." },
          { id: "people", name: "Community", text: "Look after our players and members." },
          { id: "teach", name: "Teaching", text: "Teach camps and write lessons." },
          { id: "hr", name: "HR and management", text: "Look after the team and its work." },
          { id: "other", name: "Something else", text: "Not on the list? Tell us what you do." },
        ],
      },
    ],
  },
  hello: {
    label: "Say hello",
    title: "Tell us three things.",
    sub: "No form and no CV needed. A short message is enough.",
    steps: [
      { name: "Who you are", text: "Your name or username, and what you like making." },
      { name: "One thing you made", text: "A link, a screenshot or a video. Unfinished is fine." },
      { name: "Your time", text: "Roughly how many hours a week you have." },
    ],
    contactTitle: "Send it here",
    email: "Write an email",
    copy: "Copy email address",
    copied: "Copied",
    knowTitle: "Good to know",
    know: [
      "We are an early startup, not yet a registered company.",
      "We can't promise a place, but we would like to know you.",
      "Agree on pay and terms with us before starting any work.",
      "Under 18? Talk to a parent or guardian first.",
    ],
  },
  mail: {
    subject: "Working with XPR",
    body: "Hi XPR,\n\nWho I am:\n\nOne thing I made (link):\n\nHours a week I have:\n",
  },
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
    text: "You found the whole formula, so your reward is ready.",
    cta: "Claim reward",
    close: "Close",
    reset: "Reset hunt",
  },
};

export type Lang = "en" | "th";

/** One line in the chosen language. Without a Thai line it stays in English. */
export const say = (lang: Lang, line: string) => (lang === "th" ? (thai[line] ?? line) : line);

/** The same content with every line that has a Thai version swapped in. Links, ids and numbers stay. */
function toThai<T>(value: T): T {
  if (typeof value === "string") return say("th", value) as T;
  if (Array.isArray(value)) return value.map(toThai) as T;
  if (value && typeof value === "object") return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, toThai(v)])) as T;
  return value;
}

const en = { humanMade, masAddons, site, nav, pages, intro, levels, hero, make, albums, tools, campEvent, about, story, join, careers, game };

/** Components read this through useLang() in providers.tsx. */
export const copy = { en, th: toThai(en) };
