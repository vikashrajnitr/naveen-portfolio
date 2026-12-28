// Single source of truth for all site copy. Edit this file to update the portfolio.

export const profile = {
  name: "Naveen Kumar",
  title: "Battery Materials Researcher",
  position: "Global Korea Scholarship (GKS-R&D) PhD Research Scholar",
  scholarship: "Global Korea Scholarship",
  scholarshipShort: "GKS-R&D",
  lab: "Nanomaterials & System Lab (NMSL)",
  department: "Major of Mechatronics Engineering, Faculty of Applied Energy System",
  university: "Jeju National University",
  location: "Jeju, Republic of Korea",
  tagline:
    "Designing sustainable, high-performance electrode materials for next-generation sodium-ion, lithium-ion and solid-state batteries.",
  emails: ["naveenkhzb@gmail.com", "naveenk@iitbhilai.ac.in"],
  siteUrl: "https://naveenkumar-research.vercel.app",
  links: {
    scholar: "https://scholar.google.com/citations?user=Df2G8NAAAAAJ",
    linkedin: "https://www.linkedin.com/in/naveen-kumar-6b1969311",
    // Add when available (leave "" to hide):
    orcid: "",
    researchgate: "",
  },
  // Optional: put a CV PDF in /public and set e.g. "/Naveen_Kumar_CV.pdf" (leave "" to hide)
  cv: "",
};

export const highlights = [
  { value: "Springer Nature", label: "Book chapter on solid-state batteries (2026)" },
  { value: "Adv. Sustain. Syst.", label: "Review on high-voltage Li-ion cathodes (2025)" },
  { value: "Global Korea Scholar", label: "GKS-R&D, Korean Government Scholarship (2026)" },
  { value: "IIT Bhilai", label: "M.Sc. Material Chemistry & EVT" },
];

export const about = [
  "I am a chemistry researcher specializing in advanced functional materials and electrochemical energy storage. I completed my Master of Science in Chemistry at the Indian Institute of Technology (IIT) Bhilai, India.",
  "My research focuses on sustainable, high-performance electrode materials for next-generation rechargeable batteries: sodium-ion, lithium-ion and solid-state energy storage systems.",
  "For my master's thesis, I developed biomass-derived hard carbon anodes for sodium-ion batteries, working across material synthesis, structural characterization, electrode fabrication and electrochemical performance evaluation.",
  "I am currently pursuing doctoral research as a Global Korea Scholarship (GKS-R&D) PhD Research Scholar at Jeju National University, Republic of Korea.",
];

export const vision =
  "Batteries for a clean-energy future must be built from materials that are abundant, affordable and sustainable. My goal is to turn waste into high-performance electrodes and to make sodium-ion and solid-state storage a practical reality.";

// Newest first. `tag` controls the colour of the badge.
export const news: { date: string; tag: "Milestone" | "Publication" | "Award" | "Event"; text: string }[] = [
  { date: "2026", tag: "Award", text: "Selected for the Global Korea Scholarship (GKS-R&D), a fully funded Korean Government Scholarship for doctoral research." },
  { date: "2026", tag: "Milestone", text: "Joined the Nanomaterials & System Lab (NMSL), Jeju National University, Republic of Korea, as a PhD Research Scholar." },
  { date: "2026", tag: "Publication", text: "Book chapter on solid-state batteries published by Springer Nature." },
  { date: "2026", tag: "Publication", text: "Manuscript on bio-waste-derived hard carbon anodes for sodium-ion batteries submitted to Energy Storage Materials." },
  { date: "2025", tag: "Publication", text: "Review on next-generation high-voltage Li-ion cathodes published in Advanced Sustainable Systems (Wiley)." },
  { date: "2025", tag: "Milestone", text: "Completed M.Sc. in Material Chemistry & EVT at IIT Bhilai, with a thesis on hard carbon anodes for Na-ion batteries." },
  { date: "2025", tag: "Event", text: "Attended \u201cPowering the Future – Batteries & Supercapacitors\u201d at IIT Hyderabad." },
];

export const interests = [
  { title: "Sodium-Ion Batteries", detail: "Low-cost, earth-abundant alternatives to lithium" },
  { title: "Lithium-Ion Batteries", detail: "High-voltage cathodes and electrode design" },
  { title: "Solid-State Batteries", detail: "Safer, higher-energy-density storage" },
  { title: "Hard Carbon Anodes", detail: "Biomass-derived, sustainable carbon materials" },
  { title: "MXene-Based Hybrids", detail: "2D materials for fast charge storage" },
  { title: "Supercapacitors", detail: "High-power electrochemical energy storage" },
  { title: "Green Hydrogen", detail: "Energy conversion technologies" },
  { title: "Functional Nanomaterials", detail: "Structure–property design at the nanoscale" },
];

export type TimelineItem = {
  period: string;
  title: string;
  org: string;
  place: string;
  description?: string;
  points?: string[];
  tags?: string[];
};

export const timeline: TimelineItem[] = [
  {
    period: "2026 — Present",
    title: "PhD Research Scholar · Global Korea Scholarship (GKS-R&D)",
    org: "Nanomaterials & System Lab (NMSL), Jeju National University",
    place: "Major of Mechatronics Engineering, Faculty of Applied Energy System · Jeju 63243, Republic of Korea",
    description:
      "Doctoral research on advanced materials for next-generation energy storage and conversion, supported by the Global Korea Scholarship (GKS-R&D).",
  },
  {
    period: "May 2024 — May 2025",
    title: "M.Sc. Thesis Research",
    org: "Indian Institute of Technology (IIT) Bhilai",
    place: "Supervisor: Dr. Katchala Nanaji",
    description:
      "Thesis: Development of Bio-waste-Derived Hard Carbon Anode Materials for Sodium-Ion Battery Applications.",
    points: [
      "Synthesized biomass-derived hard carbons as sustainable sodium-ion battery anodes",
      "Prepared electrode slurries, coated electrodes and assembled coin cells",
      "Evaluated electrochemical performance with CV, GCD and EIS",
      "Characterized structure and morphology using XRD, Raman, FE-SEM, TEM and FTIR",
    ],
    tags: ["Hard Carbon", "Sodium-Ion", "Coin Cells", "CV · GCD · EIS"],
  },
  {
    period: "2023 — 2025",
    title: "M.Sc. in Material Chemistry and EVT",
    org: "Indian Institute of Technology (IIT) Bhilai",
    place: "Chhattisgarh, India",
  },
];

export const skills: { group: string; items: string[] }[] = [
  {
    group: "Electrochemical Techniques",
    items: ["Cyclic Voltammetry (CV)", "Galvanostatic Charge–Discharge (GCD)", "Electrochemical Impedance Spectroscopy (EIS)"],
  },
  {
    group: "Material Characterization",
    items: ["X-ray Diffraction (XRD)", "Raman Spectroscopy", "FTIR Spectroscopy", "FE-SEM", "TEM", "UV-Visible Spectroscopy"],
  },
  {
    group: "Experimental Skills",
    items: ["Material Synthesis", "Electrode Slurry Preparation", "Slurry Coating", "Coin-Cell Assembly", "Electrochemical Testing"],
  },
  {
    group: "Software",
    items: ["Origin", "ChemDraw", "GaussView (Basic)", "MobaXterm", "Microsoft Office"],
  },
];

export const events = [
  { year: "2025", title: "Powering the Future – Batteries & Supercapacitors", place: "IIT Hyderabad" },
  { year: "2024", title: "Workshop on Computational Chemistry", place: "IIT Bhilai" },
  { year: "2023", title: "Workshop on Advances in Bioinorganic Chemistry", place: "IIT Bhilai" },
  { year: "2023", title: "Indo-German Green Hydrogen Workshop", place: "IIT Bhilai" },
];

export const awards = [
  { year: "2026", title: "Selected for the Global Korea Scholarship (GKS-R&D)" },
  { year: "2023", title: "Qualified IIT JAM Chemistry" },
  { year: "2022", title: "Qualified CUET-PG Chemistry" },
  { year: "2019", title: "Qualified JEE Main" },
];

export const languages = [
  { name: "English", level: "Professional working proficiency" },
  { name: "Hindi", level: "Native" },
];
