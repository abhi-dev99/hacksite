/**
 * ─────────────────────────────────────────────────────────────
 *  TIMELINE DATA — PLACEHOLDER CONTENT ONLY
 * ─────────────────────────────────────────────────────────────
 *  Nothing here is confirmed. Every date/time stays "TBA" until
 *  the schedule is final.
 *
 *  This is the ONLY file you need to edit to change the board.
 *
 *  Event fields
 *  ────────────
 *  id           unique id (React key)
 *  phase        "01", "02"… shown on the card
 *  codename     operation codename (stamped on the photo)
 *  title        event name (handwritten on the polaroid)
 *  subtitle     one-line tagline
 *  date / time  free text, keep "TBA" until confirmed
 *  description  1–2 sentences, always visible on the card
 *  details      bullet points shown on the sticky note when focused
 *  icon         key from components/SceneArt.jsx (scene art)
 *  image        OPTIONAL path to a real photo, e.g. "/photos/briefing.jpg"
 *               (put the file in /public/photos). Without it a
 *               drawn illustration
 *               (components/SceneArt.jsx) is used.
 *  variant      "polaroid" | "dossier" (case file) | "clipping" (newspaper)
 *  fastener     "pin" | "tape"
 *  scribble     OPTIONAL short red-marker note written on the card
 *  x, y         where the card is pinned on the board (board pixels)
 *  tilt         rotation in degrees, keep it small (-4 … 4)
 */

/** Size of the planning wall in "board pixels". Cards are placed inside it. */
export const BOARD = { w: 2800, h: 1800 };

export const timelineEvents = [
  {
    id: 1,
    variant: "polaroid",
    fastener: "pin",
    scribble: "day 1!",
    phase: "01",
    codename: "TOKYO",
    title: "Crew Recruitment",
    subtitle: "Registrations open",
    date: "TBA",
    time: "TBA",
    description: "Teams register and lock in their crew members.",
    details: ["Form a team and register", "Eligibility + team rules shared", "Confirmation to every member"],
    icon: "users",
    x: 160,
    y: 260,
    tilt: -3,
  },
  {
    id: 2,
    variant: "dossier",
    fastener: "pin",
    phase: "02",
    codename: "BERLIN",
    title: "The Briefing",
    subtitle: "Orientation & rules",
    date: "TBA",
    time: "TBA",
    description: "Challenge format, judging criteria and the rules nobody breaks.",
    details: ["Challenge walkthrough", "Tooling overview", "Live Q&A"],
    icon: "briefcase",
    x: 760,
    y: 170,
    tilt: 2,
  },
  {
    id: 3,
    variant: "clipping",
    fastener: "tape",
    scribble: "we're in",
    phase: "03",
    codename: "NAIROBI",
    title: "Access Granted",
    subtitle: "The operation goes live",
    date: "TBA",
    time: "TBA",
    description: "The intentionally broken repositories are released to every crew.",
    details: ["Broken repos released", "Environment unlocked", "The clock starts"],
    icon: "terminal",
    x: 1360,
    y: 290,
    tilt: -1.5,
  },
  {
    id: 4,
    variant: "polaroid",
    fastener: "tape",
    scribble: "look closer",
    phase: "04",
    codename: "RIO",
    title: "Trace the Sabotage",
    subtitle: "Reverse-engineering phase",
    date: "TBA",
    time: "TBA",
    description: "Crews dissect the sabotaged code and map exactly what was broken.",
    details: ["Find failure points", "Map dependencies", "Plan the agent's strategy"],
    icon: "scan",
    x: 1980,
    y: 190,
    tilt: 3,
  },
  {
    id: 5,
    variant: "dossier",
    fastener: "pin",
    scribble: "the big one",
    phase: "05",
    codename: "DENVER",
    title: "Agent Deployment",
    subtitle: "Let the agents work",
    date: "TBA",
    time: "TBA",
    description: "AI agents are unleashed to find the faults and ship the fixes.",
    details: ["Agents run on target repos", "Fixes validated", "Iterate and harden"],
    icon: "bot",
    x: 2140,
    y: 1000,
    tilt: -2,
  },
  {
    id: 6,
    variant: "polaroid",
    fastener: "pin",
    phase: "06",
    codename: "HELSINKI",
    title: "Checkpoint Review",
    subtitle: "Mid-operation check",
    date: "TBA",
    time: "TBA",
    description: "Mentors review progress and help crews correct course.",
    details: ["Mentor walkthroughs", "Progress vs. plan", "Course corrections"],
    icon: "shield",
    x: 1520,
    y: 1110,
    tilt: 2,
  },
  {
    id: 7,
    variant: "clipping",
    fastener: "tape",
    scribble: "no late entries!",
    phase: "07",
    codename: "OSLO",
    title: "Final Extraction",
    subtitle: "Submissions close",
    date: "TBA",
    time: "TBA",
    description: "Final agents, fixes and write-ups go in before the doors seal.",
    details: ["Final submission window", "Repo + demo hand-in", "No late entries"],
    icon: "lock",
    x: 900,
    y: 1000,
    tilt: -3,
  },
  {
    id: 8,
    variant: "polaroid",
    fastener: "pin",
    scribble: "★ winners",
    phase: "08",
    codename: "LISBOA",
    title: "The Escape",
    subtitle: "Results & debrief",
    date: "TBA",
    time: "TBA",
    description: "Judging wraps up and the winning crews are revealed.",
    details: ["Judging results", "Winners announced", "Operation debrief"],
    icon: "trophy",
    x: 280,
    y: 1120,
    tilt: 1.5,
  },
];

/**
 * Everything on the planning wall that isn't an event. Drawn in the order
 * listed, so put big paper sheets first and small things on top.
 *  sheet      aged paper: paper "graph" | "kraft" | "lined"; optional
 *             title/sub (marker heading), tally, notes [{x,y,text,tilt}]
 *  label      torn paper scrap with a red marker note
 *  sticky     yellow sticky note
 *  blueprint  floor plan of the target with the vault circled
 *  map        city map with the getaway route
 *  rules      typed index card
 *  prop       a pinned object: mask | jumpsuit | cash | glasses | crane | radio | keys
 */
export const boardDecor = [
  {
    type: "sheet", paper: "graph", x: 1040, y: 690, w: 720, h: 380, tilt: -1.2,
    notes: [
      { x: 24, y: 340, text: "t + 36h → ??", tilt: -3 },
      { x: 590, y: 36, text: "plan B?", tilt: 5 },
    ],
  },
  { type: "sheet", paper: "kraft", x: 1150, y: 26, w: 580, h: 236, tilt: 0.6, title: "THE PLAN", sub: "Hackathon · name TBA" },
  { type: "sheet", paper: "lined", x: 1780, y: 30, w: 180, h: 150, tilt: -3, tally: "days left: TBA" },
  { type: "label", x: 92, y: 160, text: "start here ↓", tilt: -6 },
  { type: "label", x: 590, y: 1640, text: "← way out", tilt: 4 },
  { type: "blueprint", x: 1120, y: 740, w: 560, h: 250 },
  { type: "map", x: 2490, y: 110, w: 260, h: 330, tilt: 3 },
  { type: "sticky", x: 2520, y: 520, text: "Dates TBA. Don't trust any countdown yet.", tilt: 4 },
  { type: "sticky", x: 110, y: 790, text: "Agents fix what we broke.", tilt: -3 },
  { type: "sticky", x: 2160, y: 1560, text: "Bring chargers. Seriously.", tilt: 2 },
  { type: "rules", x: 24, y: 1400, tilt: -4, lines: ["1. Follow the plan.", "2. Commit often.", "3. Read the logs.", "4. Nobody touches main."] },
  { type: "prop", name: "cash", x: 600, y: 740, tilt: -4 },
  { type: "prop", name: "mask", x: 1800, y: 700, tilt: 6 },
  { type: "prop", name: "jumpsuit", x: 2590, y: 1290, tilt: 2 },
  { type: "prop", name: "radio", x: 1190, y: 1510, tilt: 5 },
  { type: "prop", name: "glasses", x: 1310, y: 1640, tilt: -8 },
  { type: "prop", name: "crane", x: 790, y: 1560, tilt: 6 },
  { type: "prop", name: "keys", x: 560, y: 30, tilt: 10 },
];

/** Extra dashed marker lines from the vault on the blueprint to some events (ids). */
export const vaultLinks = [3, 5, 7];
