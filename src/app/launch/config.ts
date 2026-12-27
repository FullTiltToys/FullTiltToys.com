export const oto = {
  title: "OTO",
  opening: "Curiously controllable.",
  request: "Join the list",
  lines: ["Stainless steel.", "No batteries.", "No electronics."] as const,
  signupTitle: "Join the list.",
  signupText: "Receive a private offer at launch.",
  thanks: "You're on the list.",
  testMode: "Test mode",
  emailLabel: "Email",
  invalidEmail: "Enter a valid email.",
  footerEmail: "info@fulltilttoys.com",
  logo: {
    src: "/logos/full-tilt-toys-white.png",
    alt: "Full Tilt Toys",
  },
  photos: {
    hero: { src: "", alt: "" },
    detail: { src: "", alt: "" },
    desk: { src: "", alt: "" },
  },
} as const;

export const mark = {
  width: 260,
  height: 80,
  r: 36,
  stroke: 1.35,
  o1: { x: 40, y: 40 },
  o2: { x: 200, y: 40 },
  tBar: { x1: 88, y1: 4, x2: 152, y2: 4 },
  tStem: { x1: 120, y1: 4, x2: 120, y2: 76 },
} as const;
