import type { Project } from "@/content/types";

/** Real project - screenshots in public/projects/drinlen. */
export const drinlen: Project = {
    slug: "drinlen",
    title: "Drinlen",
    summary:
      "A citizen-led site that measures how many Bhutanese want to give back to His Majesty, His Holiness the Je Khenpo and the nation - pledges of intent only, no money collected.",
    year: "2026",
    tags: ["Next.js", "Vercel", "Product design", "Live counter"],
    href: "https://drinlen.vercel.app/",
    featured: false,
    coverUrl: "/projects/drinlen/cover.png",
  mobileUrl: "/projects/drinlen/mobile.png",
  brandColor: "#c83000",
    gallery: ["/projects/drinlen/full.png", "/projects/drinlen/mobile.png"],
    role: "Product design, frontend & backend",
    client: "Citizen-led initiative",
    services: ["UI/UX design", "Full-stack development", "Illustration"],
    metrics: [
      { value: "0", label: "Payments taken - intent only" },
      { value: "10,000", label: "First supporter milestone" },
      { value: "108", label: "Chortens on the journey page" },
    ],
    challenge:
      "People wanted to give back, but collecting money before consent from the Royal Office and the Zhung Dratshang would be the wrong order. The idea needed a way to show real public interest first.",
    solution:
      "A pledge of intent: name, dzongkhag, who you want to give back to and roughly what you would offer, from time only up to Nu 50,000. A live counter shows totals for His Majesty, the Je Khenpo and the nation, while names and phone numbers stay private. A journey page turns every name into one more chorten in a line of 108 along the Mau Chhu in Gelephu.",
    result:
      "One clear sequence - interest first, consent next, money last - with no bank details, QR codes or payment links anywhere until approval.",
  };
