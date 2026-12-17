import localFont from "next/font/local";

// Self-hosted (latin subset) so text never waits on a Google Fonts round trip.
// next/font preloads them and adds size-adjusted fallbacks, so there is no layout shift on swap.
export const serif = localFont({
  src: [{ path: "./fonts/newsreader-latin-opsz-normal.woff2", weight: "400 600", style: "normal" }],
  variable: "--font-serif",
  display: "swap",
  fallback: ["Georgia", "serif"],
});

// Italic serif is rare (pull quotes, emphasis in headings), so it loads only when used.
export const serifItalic = localFont({
  src: [{ path: "./fonts/newsreader-latin-opsz-italic.woff2", weight: "400 600", style: "italic" }],
  variable: "--font-serif-italic",
  display: "swap",
  preload: false,
  fallback: ["Georgia", "serif"],
});

export const sans = localFont({
  src: [{ path: "./fonts/hanken-grotesk-latin-wght-normal.woff2", weight: "400 600", style: "normal" }],
  variable: "--font-sans",
  display: "swap",
  fallback: ["system-ui", "sans-serif"],
});

// Only the USSD page uses it, so it is not preloaded everywhere.
export const pixel = localFont({
  src: "./fonts/vt323-latin-400-normal.woff2",
  variable: "--font-pixel",
  display: "swap",
  preload: false,
  fallback: ["monospace"],
});
