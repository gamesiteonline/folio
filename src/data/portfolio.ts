export const studio = {
  name: "Mara Ellison",
  role: "Design engineer",
  email: "studio@maraellison.com",
  location: "Lisbon",
};

export const categories = ["All", "Product", "Editorial", "Systems", "Identity"] as const;

export type Filter = (typeof categories)[number];

export type WorkCategory = Exclude<Filter, "All">;

export type Project = {
  id: string;
  title: string;
  category: WorkCategory;
  year: string;
  client: string;
  role: string;
  summary: string;
  note: string;
  outcomes: string[];
};

export const projects: Project[] = [
  {
    id: "harbor",
    title: "Harbor Ledger",
    category: "Product",
    year: "2025",
    client: "Harbor",
    role: "Design and front end",
    summary: "A private ledger that treats figures like typography.",
    note: "The account home had become a wall of cards. We replaced it with one statement: a single column, tabular figures, and a margin for the notes a banker actually writes. Type does the hierarchy. Color barely appears.",
    outcomes: [
      "Eleven summary cards reduced to one statement",
      "Figures locked to a tabular grid",
    ],
  },
  {
    id: "field",
    title: "Field Notes",
    category: "Editorial",
    year: "2024",
    client: "Field & Rule",
    role: "Art direction",
    summary: "A magazine for writers who prefer the long walk.",
    note: "An issue system for essays that can run long without feeling like a blog. Cover grid, caption style, and a reading measure that stays near sixty-six characters, including on a phone.",
    outcomes: [
      "Essay measure held near 66 characters",
      "One reading theme shared by print and phone",
    ],
  },
  {
    id: "atelier",
    title: "Atelier Index",
    category: "Systems",
    year: "2024",
    client: "Atelier North",
    role: "Design systems",
    summary: "Tokens taken from the workshop, not invented in a file.",
    note: "The furniture house already had a visual language in paper samples and catalogs. We named the radii, the type steps, and the material colors, then used that list for the product site. Nothing in the system was new. It was finally written down.",
    outcomes: [
      "Print samples became the token source",
      "Catalog and site share one type ramp",
    ],
  },
  {
    id: "northline",
    title: "Northline",
    category: "Identity",
    year: "2023",
    client: "Northline Rail",
    role: "Identity and wayfinding",
    summary: "Wayfinding for a coastal line, with almost no noise.",
    note: "Stations had accumulated signs. The new system is one steel panel, one typeface, and a color taken from the platform stone. The station name is set once, large, and left alone.",
    outcomes: [
      "Sign types cut from nine to one",
      "Station names set in a single size",
    ],
  },
  {
    id: "press",
    title: "Press Room",
    category: "Editorial",
    year: "2023",
    client: "Press Room",
    role: "Product design",
    summary: "A publisher’s archive, organized like a colophon.",
    note: "Backlist, rights, and issue history lived in three spreadsheets. The archive reads as a colophon first: title, year, printer, then the rest. Search is a quiet field, not a dashboard.",
    outcomes: [
      "Three spreadsheets became one reading order",
      "Each title opens on its colophon",
    ],
  },
  {
    id: "hours",
    title: "Studio Hours",
    category: "Product",
    year: "2022",
    client: "Independent practices",
    role: "Product design and front end",
    summary: "Booking for studios that still keep appointment cards.",
    note: "A scheduler that looks like the card on a studio desk: the day, the hour, and who is coming. No marketplace chrome. The confirmation reads as a short letter.",
    outcomes: [
      "A week reads as a column, not a grid of pills",
      "Confirmations written as letters",
    ],
  },
];

export const skillGroups = [
  {
    title: "Interface",
    items: [
      ["Composition", "Grids, measure, and what to leave out"],
      ["Type systems", "Pairing, hierarchy, and tabular figures"],
      ["Art direction", "Covers, sequences, and photographic crops"],
      ["Prototyping", "Clickable studies before the real build"],
    ],
  },
  {
    title: "Engineering",
    items: [
      ["React", "Interfaces that stay as quiet as the design"],
      ["TypeScript", "Types as part of the spec, not a later pass"],
      ["Accessibility", "Keyboard, names, contrast, and reduced motion"],
      ["Design tokens", "One list shared by design and code"],
    ],
  },
  {
    title: "Practice",
    items: [
      ["Interviews", "Listening before the first grid"],
      ["Workshops", "Decisions made in the room, then written down"],
      ["Writing", "Interface copy with a measured line"],
      ["Editorial", "Issues, archives, and long reading"],
    ],
  },
] as const;

export const facts = [
  ["Based", "Lisbon, working remotely"],
  ["Practice", "Since 2014"],
  ["Focus", "Product, editorial, identity"],
  ["Booking", "A few projects in 2027"],
] as const;
