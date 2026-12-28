// Publications list, newest first. Author names as listed on the publisher's page;
// the site owner's name (OWNER_AUTHOR) is highlighted automatically.

export type Publication = {
  title: string;
  authors?: string; // omit if not yet public
  venue: string;
  publisher?: string;
  details?: string;
  year: string;
  type: "Review Article" | "Book Chapter" | "Research Article";
  status: "Published" | "Under Review";
  doi?: string;
  /** Which graphical-abstract thumbnail to draw (see components/PubArt.tsx). */
  art: "hard-carbon" | "solid-state" | "cathode";
};

export const OWNER_AUTHOR = "N. Kumar";

export const publications: Publication[] = [
  {
    title: "Engineering Bio-waste-Derived Hard Carbons as High-Efficiency Anodes for Sodium-Ion Batteries",
    venue: "Energy Storage Materials",
    year: "2026",
    type: "Research Article",
    status: "Under Review",
    art: "hard-carbon",
  },
  {
    title: "Recent Advances, Challenges, and Future Perspectives of Solid-State Batteries",
    authors: "T. Dewangan, N. Keshari, T. Gandharv, K. Basu, N. Kumar, K. Nanaji",
    venue: "Electrochemistry of Next-Generation Solid-State Batteries",
    publisher: "Springer Nature",
    details: "pp. 231–260",
    year: "2026",
    type: "Book Chapter",
    status: "Published",
    doi: "10.1007/978-981-95-7603-6_9",
    art: "solid-state",
  },
  {
    title: "Next-Generation High-Voltage Cathodes for Lithium-Ion Batteries: Challenges, Innovations, and Future Directions",
    authors: "N. Keshari, T. Dewangan, K. Basu, T. Gandharv, N. Kumar, P. Panda, K. Nanaji",
    venue: "Advanced Sustainable Systems",
    publisher: "Wiley",
    details: "9 (10), e00543",
    year: "2025",
    type: "Review Article",
    status: "Published",
    doi: "10.1002/adsu.202500543",
    art: "cathode",
  },
];

export const doiUrl = (doi: string) => `https://doi.org/${doi}`;

/** Plain-text reference (APA-like) used by the "Cite" button. */
export function citation(p: Publication): string {
  const where = p.type === "Book Chapter" ? `In ${p.venue}${p.details ? ` (${p.details})` : ""}. ${p.publisher ?? ""}.` : `${p.venue}${p.details ? `, ${p.details}` : ""}.`;
  return `${p.authors ?? "N. Kumar et al."} (${p.year}). ${p.title}. ${where}${p.doi ? ` ${doiUrl(p.doi)}` : ""}`.replace(/\s+\./g, ".");
}
