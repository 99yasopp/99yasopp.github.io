/**
 * Every word on the Journey site lives here. Edit this file only.
 * Colours and camera live in config.ts; nothing here is layout.
 */

export const person = {
  name: 'Yasser El Mahdi Yamoun',
  firstName: 'Yasser',
  role: 'Computer science student',
  place: 'Algiers',
  tagline:
    'I build complete systems: an app that hosts a multiplayer game from a phone, a world map built to stay fast on one.',
  email: 'yamounyassermahdi@gmail.com',
  github: 'https://github.com/99yasopp',
  githubLabel: 'github.com/99yasopp',
  availability:
    'Open to internships, student projects, and anything where the hard part is the algorithm.',
  school: 'National Higher School of Advanced Technologies (NHSAT), Algiers',
  otherSite: 'The Living Workspace',
};

export type ChapterId = 'arrival' | 'about' | 'skills' | 'projects' | 'experience' | 'contact';

export type Chapter = {
  id: ChapterId;
  index: number;
  kicker: string;
  title: string;
  /** Terrain-world label for the landmark. */
  terrain: string;
  /** City-world label for the landmark. */
  city: string;
  lede: string;
  hint: string;
};

export const chapters: Chapter[] = [
  {
    id: 'arrival',
    index: 0,
    kicker: 'Chapter 0 — Arrival',
    title: 'Yasser El Mahdi Yamoun',
    terrain: 'Misty valley at sunrise',
    city: 'Skyline at dusk',
    lede: person.tagline,
    hint: 'Scroll to begin. Or press ↓.',
  },
  {
    id: 'about',
    index: 1,
    kicker: 'Chapter 1 — About me',
    title: 'A cabin by the lake',
    terrain: 'Cabin by the lake',
    city: 'Rooftop apartment',
    lede: "I'm a computer science student in the MI track at NHSAT in Algiers. I learn by building the whole thing: the interface, the logic, and the parts that usually get skipped.",
    hint: 'The first stop on the path.',
  },
  {
    id: 'skills',
    index: 2,
    kicker: 'Chapter 2 — Skills',
    title: 'A stone circle in the grove',
    terrain: 'Stone circle',
    city: 'Server-tower district',
    lede: 'Each stone is a skill. Honest levels: what I use without looking, what I ship with, and what I am still learning.',
    hint: 'Fourteen stones, three rings.',
  },
  {
    id: 'projects',
    index: 3,
    kicker: 'Chapter 3 — Projects',
    title: 'Three peaks, three projects',
    terrain: 'Mountain peaks',
    city: 'Billboard towers',
    lede: 'The three things I have built. Click a peak — or a billboard — for the full story.',
    hint: 'Click a landmark to open it.',
  },
  {
    id: 'experience',
    index: 4,
    kicker: 'Chapter 4 — Experience',
    title: 'The trail so far',
    terrain: 'Winding trail',
    city: 'Maglev line',
    lede: 'Milestones from 2021 to 2026. The short version: a Minesweeper, a baccalaureate, NHSAT, and two applications.',
    hint: 'Follow the markers.',
  },
  {
    id: 'contact',
    index: 5,
    kicker: 'Chapter 5 — Contact',
    title: 'The beacon',
    terrain: 'Lighthouse',
    city: 'Broadcast tower',
    lede: person.availability,
    hint: 'The light is on.',
  },
];

export const about = {
  intro: [
    "I'm a computer science student in the MI track at NHSAT — the National Higher School of Advanced Technologies — in Algiers. I learn by building the whole thing: the interface, the logic, and the parts that usually get skipped, like the network layer or the performance budget on a phone.",
    "Most of what I know comes from taking a problem apart until the pieces are simple. Algorithms and dynamic programming are where I'm strongest, and I keep ending up on projects where the hard part isn't the screen but what runs behind it.",
  ],
  timeline: [
    {
      year: '2021',
      title: 'First place, middle-school competition',
      body: 'A Minesweeper built from scratch in Scratch. No libraries, no search: the mine layout, the numbering and the reveal logic worked out by hand.',
    },
    {
      year: '2025',
      title: 'Baccalaureate, mathematics stream',
      body: '18.12/20.',
    },
    {
      year: '2025',
      title: 'NHSAT, Algiers',
      body: 'Started the MI track: mathematics and computer science.',
    },
    {
      year: '2026',
      title: 'Major of my promotion',
      body: 'Second semester and the full year, annual average 17.04/20.',
    },
    {
      year: '2026',
      title: 'NoctWolf',
      body: 'My first networked application.',
    },
    {
      year: '2026',
      title: 'Wrld/Map',
      body: 'Built around mobile performance limits.',
    },
  ],
};

export type Project = {
  id: string;
  name: string;
  year: string;
  meta: string;
  tagline: string;
  body: string[];
  stack: string[];
  links: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    id: 'noctwolf',
    name: 'NoctWolf',
    year: '2026',
    meta: 'Android app · Solo',
    tagline: 'A werewolf game manager where one phone runs the whole table.',
    body: [
      'The host phone is the server; players join from the app or from a browser on the same Wi-Fi.',
      'I built the narrator dashboard for phases, votes, night actions and timers, classic and custom role setups, and a guest web client so people can join without installing anything. Roles can be generated by an AI model using the host\u2019s own API key. Ships in English, French and Arabic with a full right-to-left layout.',
      'The hard part was hosting a real server on a phone and keeping every client in sync over the local network, with reconnects and late joiners, without breaking the game state.',
    ],
    stack: ['Expo', 'React Native', 'TypeScript', 'local sockets', 'mDNS'],
    links: [
      { label: 'Code', href: 'https://github.com/99yasopp/noctwolf' },
      { label: 'Download', href: 'https://github.com/99yasopp/noctwolf/releases/latest' },
    ],
  },
  {
    id: 'wrld-map',
    name: 'Wrld/Map',
    year: '2026',
    meta: 'Web app · Solo',
    tagline: 'A pannable world map you can click and search.',
    body: [
      'Pick a country for its facts, World Bank figures and neighbours, or step back to 1000, 1500, 1815 and 1914 and see the world drawn with historical borders instead of modern ones.',
      'It measures great-circle distance, draws a live day\u2013night shadow from the sun\u2019s position, ranks countries by population, area and GDP, keeps every view in the URL so it can be shared, and works from the keyboard. No backend: the geometry is simplified and quantized at build time and shipped as plain JSON, so the map loads without a map library.',
      'The hard part was mobile performance \u2014 the map had to stay smooth on a phone without WebGL, so the renderer only redraws what changes.',
    ],
    stack: ['React', 'TypeScript', 'Vite', 'd3-geo', 'SVG'],
    links: [
      { label: 'Code', href: 'https://github.com/99yasopp/wrld-map' },
      { label: 'Open site', href: 'https://99yasopp.github.io/wrld-map/' },
    ],
  },
  {
    id: 'minesweeper',
    name: 'Minesweeper',
    year: '2021',
    meta: 'Scratch · Solo · First place',
    tagline: 'A complete Minesweeper that took first place in a middle-school competition.',
    body: [
      'Built in Scratch with no libraries and no search: the mine layout, the numbering and the reveal logic were worked out by hand.',
      'It is the oldest thing here and the reason the rest exists \u2014 the first time a program I wrote did something I could not do faster myself.',
    ],
    stack: ['Scratch', 'game logic'],
    links: [],
  },
];

export type Skill = { name: string; level: number; note: string };

export const skills: { group: string; hint: string; items: Skill[] }[] = [
  {
    group: 'Strong',
    hint: 'Day to day, no lookup',
    items: [
      { name: 'Python', level: 5, note: 'Scripts, data structures, the default tool' },
      { name: 'Algorithms', level: 5, note: 'Dynamic programming, graphs, complexity' },
      { name: 'AI agents', level: 4, note: 'Agentic workflows, tool calling, prompts as code' },
      { name: 'Networking', level: 4, note: 'TCP sockets, local discovery, device-to-device' },
      { name: 'Problem solving', level: 5, note: 'Taking it apart until the pieces are simple' },
    ],
  },
  {
    group: 'Comfortable',
    hint: 'Ship with it, still reading docs',
    items: [
      { name: 'TypeScript', level: 4, note: 'Types first, then the interface' },
      { name: 'React Native', level: 4, note: 'Expo, native modules, Android builds' },
      { name: 'C', level: 3, note: 'Memory, pointers, the machine underneath' },
      { name: 'Linux', level: 4, note: 'Daily driver, shell, packages, troubleshooting' },
      { name: 'Git', level: 4, note: 'Branches, histories, GitHub Actions' },
    ],
  },
  {
    group: 'Learning',
    hint: 'Active, not claimed',
    items: [
      { name: 'React web', level: 2, note: 'Components, state, this site' },
      { name: 'Backend', level: 2, note: 'APIs, persistence, deployment' },
      { name: 'Cybersecurity', level: 2, note: 'Threat models, network basics' },
      { name: 'Spanish', level: 1, note: 'Early, slow, useful' },
    ],
  },
];

export const languages = [
  { name: 'Arabic', level: 'Native' },
  { name: 'English', level: 'C1' },
  { name: 'French', level: 'C1' },
  { name: 'Spanish', level: 'Learning' },
];

export const facts = [
  'Mr. Robot is the reason I wanted to understand systems, security, and how machines actually work.',
  'I play on Linux. Getting a Windows-only game to run means reading the error, finding the right layer, and testing until it works — the same loop as debugging.',
  'I count monotone paths through an 8×8 grid for fun. 3432 on an empty board.',
  'Volleyball keeps me working with a team instead of a screen.',
  'The first program I was proud of was a Minesweeper in Scratch, in 2021.',
  'My baccalaureate average was 18.12/20. My annual average at NHSAT is 17.04/20.',
];

export const meta = {
  title: 'Yasser El Mahdi Yamoun — The Journey',
  description:
    'A scroll-driven 3D journey through the work of Yasser El Mahdi Yamoun: computer science student at NHSAT, Algiers. Projects, skills, timeline and contact.',
};

/** Footer / menu link to the other portfolio. */
export const otherSite = {
  label: 'See my other portfolio',
  name: 'The Living Workspace',
  href: `${import.meta.env.BASE_URL}living-workspace/`,
};
