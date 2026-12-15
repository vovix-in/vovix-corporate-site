import type { Config } from "tailwindcss";

/** Vovix brand system — v3.
 *
 *  Every brand value below is sampled from the original logo artwork
 *  (public/assets/logo-vovix.png), not chosen by taste:
 *    alpha mark + "VOV" ........ navy   #072836
 *    alpha sweep + pixel trail . green  #09A54C
 *    rule under the wordmark ... cyan   #1FF3F3
 *    "IX" metallic letters ..... silver #ADADAC
 *
 *  Contrast rules (WCAG 2.1):
 *    brand.fill on white is 3.23:1 → fills, icons, large display type only.
 *    brand.ink  on white is 5.25:1 → the text-safe green (same hue, darker).
 *    navy on brand.fill is 4.76:1  → primary buttons are navy-on-green.
 *    brand.fill on navy is 4.76:1  → the logo green is text-safe on dark bands.
 *    cyan is decorative (rules, focus on dark, data pulses) — never body text on light. */
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        /* Porcelain / Violet — the approved corporate colour mode (Figma
           "VOVIX Corporate · Color", file e7o4X7YaeJi3PWNAtlxgdD). */
        vx: {
          paper: "#F4F3F1",     // page background
          white: "#FCFBF8",     // raised panels on paper
          ink: "#212129",       // primary text
          subdued: "#565663",   // secondary text (6.6:1 on paper)
          line: "#D4D1D9",      // rules and control borders
          dark: "#191922",      // charcoal hero and footer
          darkrule: "#4C4659",  // rules on charcoal
          cream: "#FAF8FF",     // text on charcoal
          quiet: "#CAC5D4",     // secondary text on charcoal
          violet: "#593BD0",    // primary action (white label 6.9:1)
          "violet-hover": "#4A2FB8",
          label: "#5743A2",     // eyebrow labels on light
          blue: "#5034BB",      // eyebrow on lavender
          ice: "#ECE8F8",       // workflow section
          invite: "#E9E1FA",    // closing project invitation
          "invite-ink": "#242031",
          signal: "#CEC2FF",    // highlights on dark
          contact: "#D0C4FF",   // footer contact accent
        },
        /* Pre-v11 token names, remapped onto Porcelain / Violet so pages and
           components that still use them (pricing, case studies, legal) match. */
        navy:   { DEFAULT: "#191922", deep: "#111118", raised: "#24242F", line: "rgba(255,255,255,0.10)" },
        ground: { paper: "#FCFBF8", sub: "#F4F3F1", sunken: "#ECE8F8", spec: "#191922" },
        line:   { DEFAULT: "#D4D1D9", strong: "#BDB8C6", spec: "rgba(255,255,255,0.10)" },
        ink:    { DEFAULT: "#212129", secondary: "#565663", muted: "#63636F", onspec: "#CAC5D4" },
        brand:  { fill: "#593BD0", hover: "#4A2FB8", ink: "#5743A2", wash: "#ECE8F8", onspec: "#CEC2FF", bright: "#CEC2FF" },
        cyan:   { fill: "#CEC2FF", ink: "#5034BB", wash: "#ECE8F8" },
        silver: { DEFAULT: "#ADADAC", light: "#DCDCDC", dark: "#8C8C8B" },
        state:  { ok: "#1F7A4D", warn: "#9A4A06", warnwash: "#FBF3E8", crit: "#B3261E", critwash: "#FCEEEC" },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "var(--font-sans)", "ui-sans-serif", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      fontSize: {
        label:   ["11px", { lineHeight: "16px", letterSpacing: "0.16em", fontWeight: "600" }],
        mono:    ["12px", { lineHeight: "18px", letterSpacing: "0.02em", fontWeight: "600" }],
        small:   ["14px", { lineHeight: "22px" }],
        body:    ["16px", { lineHeight: "26px" }],
        lead:    ["18px", { lineHeight: "29px", letterSpacing: "-0.006em", fontWeight: "500" }],
        h3:      ["22px", { lineHeight: "30px", letterSpacing: "-0.016em", fontWeight: "700" }],
        h2:      ["36px", { lineHeight: "42px", letterSpacing: "-0.026em", fontWeight: "800" }],
        h1:      ["44px", { lineHeight: "50px", letterSpacing: "-0.03em", fontWeight: "800" }],
        display: ["64px", { lineHeight: "66px", letterSpacing: "-0.035em", fontWeight: "800" }],
      },
      borderRadius: { chip: "6px", control: "10px", card: "14px", panel: "20px" },
      boxShadow: {
        raised:   "0 1px 2px rgba(25,25,34,0.06)",
        lifted:   "0 10px 28px rgba(25,25,34,0.10)",
        floating: "0 24px 60px rgba(25,25,34,0.18)",
        glow:     "0 6px 18px rgba(89,59,208,0.22)",
        glowlg:   "0 12px 28px rgba(89,59,208,0.30)",
      },
      maxWidth: { shell: "1200px", site: "1440px" },
      keyframes: {
        pulseDot: { "0%,100%": { opacity: "1" }, "50%": { opacity: "0.35" } },
        flow:     { to: { strokeDashoffset: "-28" } },
      },
      animation: {
        "pulse-dot": "pulseDot 1.8s ease-in-out infinite",
        flow: "flow 1.4s linear infinite",
      },
    },
  },
  plugins: [],
};
export default config;
