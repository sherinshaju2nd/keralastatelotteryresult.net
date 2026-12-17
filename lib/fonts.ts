/** The site's two typefaces: one for headings and numbers, one for text. */
import { Public_Sans, Source_Serif_4 } from "next/font/google";

const display = Source_Serif_4({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const body = Public_Sans({ subsets: ["latin"], variable: "--font-body", display: "swap" });

export const fontClasses = `${display.variable} ${body.variable}`;
