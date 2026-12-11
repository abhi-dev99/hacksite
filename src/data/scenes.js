/**
 * Canonical manifest for the 4-scene cinematic Code Heist intro.
 * Every step triggers a real video transition; the dual-track theme
 * reveal stays hidden until Scene 04 opens the vault.
 */
export const SCENES = [
  {
    id: "01",
    label: "BANK EXTERIOR",
    title: "Bank Exterior",
    align: "left",
    hold: "/media/stills/scene-01-bank-exterior-still.mp4",
    transition: "/media/videos/scene-01-bank-exterior.mp4",
    poster: "/media/posters/scene-01-bank-exterior.jpg",
    transitionRate: 1,
    eyebrow: "VIT × CCOEW PRESENT",
    headline: "CODE HEIST",
    body: "Every system has a weakness. Every vault has a plan.",
    cue: "SCROLL TO INFILTRATE",
  },
  {
    id: "02",
    label: "THE ENCOUNTER",
    title: "The Encounter",
    align: "bottom-left",
    hold: "/media/stills/scene-02-the-encounter-still.mp4",
    transition: "/media/videos/scene-02-the-encounter.mp4",
    poster: "/media/posters/scene-02-the-encounter.jpg",
    transitionRate: 1,
    headline: "THE ANSWERS ARE LOCKED AWAY.",
    body: "A broken system. A ticking clock. The solution is yours to find.",
  },
  {
    id: "03",
    label: "THE BREACH",
    title: "The Breach",
    align: "left",
    hold: "/media/stills/scene-03-masked-operatives-still.mp4",
    transition: "/media/videos/scene-03-masked-operatives.mp4",
    poster: "/media/posters/scene-03-masked-operatives.jpg",
    transitionRate: 1,
    headline: "CRACK THE CODE. OPEN THE VAULT.",
    rounds: [
      {
        name: "ROUND 01 · THE INFILTRATION",
        detail: "Online · 25 Dec 2026 (Tentative)",
      },
      {
        name: "ROUND 02 · THE FINAL HEIST",
        detail: "Offline · 8 Jan 2027 · 24 Hours",
      },
    ],
    cue: "SCROLL TO UNLOCK THE VAULT",
  },
  {
    id: "04",
    label: "THE REVEAL",
    title: "The Reveal",
    align: "finale",
    finale: true,
    hold: null,
    transition: null,
    poster: "/media/posters/scene-04-the-vault-old.jpg",
    transitionRate: 1,
    leftTag: "TRACK // 01",
    leftFlank: "REVERSE ENGINEERING",
    rightTag: "TRACK // 02",
    rightFlank: "AGENTIC AI",
    centerPrompt: "ARE YOU IN?",
    ctaLabel: "ENTER THE HEIST",
  },
];
