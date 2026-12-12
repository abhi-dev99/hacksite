/**
 * ─────────────────────────────────────────────────────────────
 *  TIMELINE DATA: the only file you need to edit for content
 * ─────────────────────────────────────────────────────────────
 *  Dates are NOT confirmed yet. Keep `date: null` until the organisers
 *  announce one; the site then shows "Date classified" instead.
 *
 *  Event fields
 *  ────────────
 *  id          unique id
 *  phase       "01", "02"…
 *  kicker      small red label above the title (round, mode…)
 *  title       big title
 *  codename    heist name stamped on the photo
 *  summary     1–2 sentences
 *  stages      OPTIONAL numbered list shown in the dossier
 *  chips       small tags, e.g. "Online", "24 hours"
 *  date        null, or text like "25 December 2026"
 *  tentative   true → shows "(tentative)" next to the date
 *  status      "tba" | "pending" | "confirmed"
 *  photo       imported image (see assets/CREDITS.md)
 *  x, y, tilt  where the polaroid is pinned on the board (board pixels)
 *
 *  Never put challenge details (broken parts, failure scenarios, tests)
 *  in here: this site is public.
 */
import finalHeist from "../assets/final-heist.jpg";
import infiltration from "../assets/infiltration.jpg";
import qualifiers from "../assets/qualifiers.jpg";
import registration from "../assets/registration.jpg";
import winners from "../assets/winners.jpg";

/** Size of the corkboard in board pixels. */
export const BOARD = { w: 1600, h: 1000 };

/** Overview text shown before the first card. */
export const planIntro = {
  kicker: "VIT × CCEW · Event timeline",
  title: "The Heist Plan.",
  summary:
    "Five milestones, from assembling your crew to the final reveal. Dates stay classified until the organisers confirm them.",
  motto: "Investigate. Reconstruct. Recover.",
};

export const timelineEvents = [
  {
    id: "registration",
    phase: "01",
    kicker: "Via Unstop",
    title: "Registration",
    codename: "THE CREW",
    summary: "Assemble your crew and register on Unstop. The registration link goes live here as soon as it opens.",
    chips: ["Team event", "Unstop"],
    date: null,
    tentative: false,
    status: "tba",
    photo: registration,
    x: 80,
    y: 520,
    tilt: -4,
  },
  {
    id: "infiltration",
    phase: "02",
    kicker: "Round 01 · Online",
    title: "The Infiltration",
    codename: "ROUND 01",
    summary:
      "Your crew receives an intentionally broken full-stack repository. Build an agentic AI that investigates it, finds the root causes, repairs it and proves the fix.",
    stages: [
      "Mission briefing",
      "Entering the target",
      "Clue discovery",
      "The recovery plan",
      "Security verification",
      "Mission accomplished",
    ],
    chips: ["Online", "Agentic AI", "Reverse engineering"],
    date: null,
    tentative: true,
    status: "tba",
    photo: infiltration,
    x: 400,
    y: 140,
    tilt: 3,
  },
  {
    id: "qualifiers",
    phase: "03",
    kicker: "Round 02",
    title: "Qualifiers",
    codename: "SHORTLIST",
    summary: "The organisers review every mission report and announce the crews that qualify for the final.",
    chips: ["Results"],
    date: null,
    tentative: false,
    status: "pending",
    photo: qualifiers,
    x: 720,
    y: 560,
    tilt: -2,
  },
  {
    id: "final-heist",
    phase: "04",
    kicker: "Final · Offline",
    title: "The Final Heist",
    codename: "24 HOURS",
    summary: "The qualifying crews meet in person for a 24-hour offline final. One night, one vault, no second chances.",
    chips: ["Offline", "24 hours"],
    date: null,
    tentative: true,
    status: "tba",
    photo: finalHeist,
    x: 1020,
    y: 150,
    tilt: 4,
  },
  {
    id: "winners",
    phase: "05",
    kicker: "The escape",
    title: "Winners",
    codename: "THE LOOT",
    summary: "The winning crews and the prizes are revealed by the organisers.",
    chips: ["Prizes"],
    date: null,
    tentative: false,
    status: "pending",
    photo: winners,
    x: 1260,
    y: 560,
    tilt: -3,
  },
];

/**
 * Atmosphere on the board (not events). Drawn first, so cards sit on top.
 *  sheet     paper: "blueprint" | "graph" | "lined"; optional lines (handwritten)
 *  strip     paper strip with typed text
 *  sticky    yellow sticky note
 *  prop      pinned object: mask | cash | radio | keys | glasses | crane | jumpsuit
 */
export const boardDecor = [
  { type: "sheet", paper: "blueprint", x: 330, y: 330, w: 620, h: 380, tilt: -2 },
  { type: "sheet", paper: "graph", x: 990, y: 470, w: 440, h: 360, tilt: 2.5 },
  {
    type: "sheet",
    paper: "lined",
    x: 40,
    y: 110,
    w: 280,
    h: 330,
    tilt: -3,
    title: "Crew checklist",
    lines: ["☐ read the mission", "☐ assemble the crew", "☐ build the agent", "☐ test. test. test."],
  },
  { type: "strip", x: 690, y: 40, w: 300, tilt: -1.5, text: "Mission objective: investigate · reconstruct · recover" },
  { type: "sticky", x: 1350, y: 130, text: "Dates TBA. Trust no countdown.", tilt: 5 },
  { type: "prop", name: "mask", x: 1390, y: 300, tilt: 7 },
  { type: "prop", name: "cash", x: 400, y: 790, tilt: -5 },
  { type: "prop", name: "keys", x: 300, y: 20, tilt: 12 },
  { type: "prop", name: "glasses", x: 1060, y: 890, tilt: -8 },
];
