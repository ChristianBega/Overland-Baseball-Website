/**
 * Color tokens for the site theme. This is the only file in `client/src` that holds raw color values;
 * components read them through `theme.palette.*` (see `createAppTheme.js`).
 *
 * Token groups:
 * - MUI keys (`primary`, `secondary`, `text`, `background`, `divider`, `success`, `warning`, `error`).
 * - Semantic additions: `text.heading`, `text.onPrimary`, `text.body`, `background.subtle`, `borders.*`.
 * - `brand.*`: one-off brand shades (glows, hover tints, overlays) that have no semantic MUI slot.
 * - `events.*`: event-type colors used by the calendar and event cards.
 * - `gradients.*`: full CSS gradient strings.
 *
 * Light values reproduce the pre-OV-142 theme exactly. Adding or renaming a token goes through the theme owner.
 */

const NAVY = "#091F40";
const NAVY_DEEP = "#082463";
const KELLY = "#4CBB17";
const WHITE = "#ffffff";

export const lightPalette = {
  mode: "light",
  common: { black: "#000", white: "#fff" },
  primary: {
    main: NAVY,
    light: "#283F76",
    dark: "#010B1F",
  },
  secondary: {
    // Kelly green stays unchanged (OV-205 decision).
    main: KELLY,
    light: "#21c067",
    dark: "#007f3b",
    hover: "#4FD810",
  },
  accent: {
    accentOne: "rgba(9,31,64,.8)",
    accentTwo: "rgba(0,154,78,.5)",
    accentThree: "#003584",
  },
  // MUI's light defaults, stated so every mode defines them.
  success: { main: "#2e7d32", light: "#4caf50", dark: "#1b5e20" },
  warning: { main: "#ed6c02", light: "#ff9800", dark: "#e65100" },
  error: { main: "#d32f2f", light: "#ef5350", dark: "#c62828" },
  divider: "rgba(0, 0, 0, 0.12)",
  text: {
    primary: "#1d1d1d",
    secondary: "#ffffffa8",
    secondary2: "hsl(0, 0%, 100%)",
    secondary4: "hsl(0, 0%, 90%)",
    secondary5: "hsl(0, 0%, 80%)",
    secondary3: "hsl(0, 0%, 70%)",
    grey: "#666666",
    // Semantic text tokens (OV-142).
    heading: NAVY,
    onPrimary: WHITE,
    // Text on kelly-green fills (buttons, active pills).
    onSecondary: WHITE,
    body: "#333333",
    label: "#000",
    strong: "#212529",
    muted: "#6c757d",
    subtle: "#adb5bd",
    faint: "#ccc",
    table: "#1a2b4f",
    placeholder: "#8c8ea4",
  },
  borders: {
    primary: "#c3c1c1a0",
    light: "#e0e0e0",
    faint: "#f0f0f0",
    card: "#d7d8e0",
    section: "#ededf1",
    input: "hsl(0, 0%, 90%)",
    row: "#e5e5e5",
  },
  background: {
    light: "#F8F9FA",
    subtle: "#F8F9FA",
    default: WHITE,
    paper: WHITE,
    past: "#faf9f8",
    stripe: "#f5f5f5",
    stripeAlt: "#f2f2f2",
    control: "#f7f7f8",
    controlAlt: "#efefef",
  },
  // Page scrollbar (applied through CSS variables in index.css).
  scrollbar: {
    track: "#f1f1f1",
    trackShadow: "rgb(158, 158, 158)",
    thumb: "#888",
    thumbHover: "#555",
  },
  brand: {
    navyDeep: NAVY_DEEP,
    navyAway: "#09255d",
    navyHover: "#06234e",
    navyToday: "#091f40a6",
    navyOverlay: "rgba(9, 31, 64, 0.6)",
    kellyDeep: "#317711",
    kellyBorder: "rgba(84, 220, 21, 0.842)",
    kellyGlow: "rgb(79, 216, 16)",
    kellyTint: "#4bbb176e",
    kellyTintBorder: "#4bbb178e",
    linkHover: "#00ff2fce",
    blueGlow: "#1642a885",
    blueGlowStrong: "#1641a8",
    focusBlue: "#1976d2",
    hoverTint: "rgba(151, 152, 152, 0.08)",
    cardShadow: "#626262ab",
    glassBorder: "#9194952b",
    glassBg: "#f9fafa1c",
    navItemFaded: "#f1f1f18e",
    navItemFadedHover: "#9b9b9bb7",
    footerDivider: "#ffffff8f",
    calendarGridBorder: "#f0f0f0ba",
  },
  events: {
    fundraiser: KELLY,
    featured: "#FBBF24",
    regular: "#1555b4",
    player: "#EF4444",
    other: "#94A3B8",
  },
  gradients: {
    primary: `radial-gradient(circle, ${NAVY_DEEP} 0%, rgba(9, 31, 64, 1) 100%)`,
    primaryShortToLeft: `linear-gradient(to left, ${NAVY_DEEP} 2%, rgba(9, 31, 64, 1) 50%)`,
    primaryToRight: `linear-gradient(to right, ${NAVY_DEEP} 70%, rgba(9, 31, 64, 1) 100%)`,
    primaryToLeft: `linear-gradient(to left, ${NAVY_DEEP} 0%, rgba(9, 31, 64, 1) 100%)`,
    primaryToTop: `linear-gradient(to top, ${NAVY_DEEP} 0%, rgba(9, 31, 64, 1) 100%)`,
    eventsCardMain: "radial-gradient(circle, #d9d9d953 0%, #393744 75%, #1A1827 89%, #110F1F 94%, #040112 100%)",
    eventsCardSecondary: "radial-gradient(circle, #d9d9d932 0%, #393744 75%, #1A1827 89%, #110F1F 94%, #040112 100%)",
    navItemActive: "linear-gradient(180deg, #5f5f5f1b 20%, #b3b3b311 40%)",
    footerGlow: "linear-gradient(to top, #008a454b, #02318e65, #091F40)",
    photoFade: "linear-gradient(to bottom, rgba(0, 0, 0, 0) 0%, rgba(36, 36, 36, 0.25) 100%)",
    signUpKelly: "linear-gradient(-2deg, #4cbb17 0%, #317711 100%)",
    modalBackdrop: "linear-gradient(135deg, rgba(76, 175, 80, 0.45) 30%, rgba(33, 150, 243, 0.55) 90%)",
    heroOverlay: "linear-gradient(135deg, rgba(9, 31, 64, 0.6) 0%, rgba(9, 31, 64, 0.6) 50%, rgba(9, 31, 64, 0.6) 100%)",
  },
};

/**
 * Dark surfaces. The owner picks one option on the OV-143 mockup page; the others are removed before review.
 * Every text pair is WCAG AA on its surfaces (ratios are on the mockup page).
 */
const DARK_SURFACES = {
  A: { bg: "#0B1424", paper: "#14213A", subtle: "#1A2944", divider: "#2A3B5A", text: "#E6EBF2", sec: "#A7B4C6", accent: "#8FB4FF" },
  B: { bg: "#121417", paper: "#1D2024", subtle: "#24282D", divider: "#343940", text: "#ECECEC", sec: "#B0B4BA", accent: "#9DB7E5" },
  C: { bg: "#0E1A14", paper: "#16271E", subtle: "#1C3126", divider: "#2C4636", text: "#E4EEE7", sec: "#A6BBAD", accent: "#8FB4FF" },
};

const makeDarkPalette = (d) => ({
  ...lightPalette,
  mode: "dark",
  primary: { main: d.accent, light: d.accent, dark: NAVY },
  // MUI's dark defaults.
  success: { main: "#66bb6a", light: "#81c784", dark: "#388e3c" },
  warning: { main: "#ffa726", light: "#ffb74d", dark: "#f57c00" },
  error: { main: "#f44336", light: "#e57373", dark: "#d32f2f" },
  divider: d.divider,
  text: {
    ...lightPalette.text,
    primary: d.text,
    grey: d.sec,
    heading: WHITE,
    onSecondary: d.bg,
    body: d.text,
    label: d.text,
    strong: d.text,
    muted: d.sec,
    subtle: d.sec,
    faint: d.sec,
    table: d.text,
    placeholder: d.sec,
  },
  borders: {
    primary: d.divider,
    light: d.divider,
    faint: d.divider,
    card: d.divider,
    section: d.divider,
    input: d.divider,
    row: d.divider,
  },
  background: {
    light: d.subtle,
    subtle: d.subtle,
    default: d.bg,
    paper: d.paper,
    past: d.subtle,
    stripe: d.subtle,
    stripeAlt: d.subtle,
    control: d.subtle,
    controlAlt: d.subtle,
  },
  scrollbar: { track: d.bg, trackShadow: d.divider, thumb: d.divider, thumbHover: d.sec },
  brand: {
    ...lightPalette.brand,
    navyToday: d.accent,
    focusBlue: d.accent,
    hoverTint: "rgba(255, 255, 255, 0.08)",
    cardShadow: "rgba(0, 0, 0, 0.6)",
    calendarGridBorder: d.divider,
  },
});

export const darkPalette = makeDarkPalette(DARK_SURFACES.A);

export const palettes = {
  light: lightPalette,
  dark: darkPalette,
};
