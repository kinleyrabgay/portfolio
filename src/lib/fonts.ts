import { DM_Mono, DM_Sans, Instrument_Serif } from "next/font/google";

/**
 * DM Sans for everything (variable: weight 100-1000 + optical size, which the
 * hero's cursor-weight effect animates), DM Mono for labels, Instrument Serif
 * italic for the occasional accent word.
 */
export const sans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  axes: ["opsz"],
  display: "swap",
});

export const mono = DM_Mono({
  variable: "--font-dm-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const serif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

export const fontVariables = `${sans.variable} ${mono.variable} ${serif.variable}`;
