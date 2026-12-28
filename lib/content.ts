// Publications list, newest first. Author names as listed on Google Scholar;
// the site owner's name (OWNER_AUTHOR) is highlighted automatically.

export type Publication = {
  title: string;
  authors?: string; // omit if not yet public
  venue: string;
  details?: string;
  year: string;
  type: "Review Article" | "Book Chapter" | "Research Article";
  status: "Published" | "Under Review";
  link?: string;
};

const scholarSearch = (title: string) => `https://scholar.google.com/scholar?q=${encodeURIComponent(`"${title}"`)}`;

export const OWNER_AUTHOR = "N. Kumar";

export const publications: Publication[] = [
  {
    title: "Engineering Bio-waste-Derived Hard Carbons as High-Efficiency Anodes for Sodium-Ion Batteries",
    venue: "Energy Storage Materials",
    year: "2026",
    type: "Research Article",
    status: "Under Review",
  },
  {
    title: "Recent Advances, Challenges, and Future Perspectives of Solid-State Batteries",
    authors: "T. Dewangan, N. Keshari, T. Gandharv, K. Basu, N. Kumar, K. Nanaji",
    venue: "Electrochemistry of Next-Generation Solid-State Batteries",
    details: "Springer Nature, pp. 231–260",
    year: "2026",
    type: "Book Chapter",
    status: "Published",
    link: scholarSearch("Recent Advances, Challenges, and Future Perspectives of Solid-State Batteries"),
  },
  {
    title: "Next-Generation High-Voltage Cathodes for Lithium-Ion Batteries: Challenges, Innovations, and Future Directions",
    authors: "N. Keshari, T. Dewangan, K. Basu, T. Gandharv, N. Kumar, P. Panda, et al.",
    venue: "Advanced Sustainable Systems",
    details: "9 (10), e00543",
    year: "2025",
    type: "Review Article",
    status: "Published",
    link: scholarSearch("Next-Generation High-Voltage Cathodes for Lithium-Ion Batteries: Challenges, Innovations, and Future Directions"),
  },
];
