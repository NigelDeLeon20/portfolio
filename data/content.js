/* =====================================================================
   YOUR PORTFOLIO CONTENT  —  edit this file, save, and the page updates.
   Nothing else needs to change. Each list below is rendered by js/main.js.

   - To ADD an item: copy one { ... } block, paste it after the last one
     (keep the comma between blocks) and change the text.
   - To REMOVE an item: delete its { ... } block.
   - Order on the page = order in this file.

   Keep the quotes around text. If your text contains a double quote,
   write it as \"  (or use single quotes ' ' around the whole text).
   ===================================================================== */

window.PORTFOLIO = {

  /* ---------- PROJECTS (visitors scroll down inside the section) ---------- */
  projects: [
    { title: "Title", position: "-position", date: "Date", description: "Description" },
    { title: "Title", position: "-position", date: "Date", description: "Description" },
    { title: "Title", position: "-position", date: "Date", description: "Description" }
  ],

  /* ---------- STACKS ----------
     The first `stacksVisible` badges show; "View all" expands the section
     downward to show the rest. */
  stacksVisible: 14,
  stacks: [
    "JavaScript"
  ],

  /* ---------- EXPERIENCE (slides left/right like a deck of cards) ----------
     title = the activity, org = organisation and place (optional),
     bullets = one line per bullet point. */
  experience: [
    {
      title: "12th DLSU Innovation and Technology - Ditech Fair 2025",
      org: "De La Salle University (Lipa City, Batangas)",
      date: "April 2025",
      bullets: [
        "Participated as Team PADYAK representing De La Salle Lipa alongside De La Salle University, La Salle Green Hills, and Immaculate Conception College to present CAPSTONE projects.",
        "Awarded Top 2 Best in CAPSTONE Project for the STEM strand."
      ]
    },
    {
      title: "CODEX: Coding and Development Excellence",
      org: "Junior Philippine Computer Science (Lipa City, Batangas)",
      date: "November 2025",
      bullets: [
        "Competed as a member of the Element Team in the CODEX coding competition."
      ]
    },
    {
      title: "eGovPH Hackathon 2026",
      org: "eGovPH (SMX Convention Center, Taguig City)",
      date: "July 2026",
      bullets: [
        "Participated as Team Luminary to develop a centralized digital government platform for the eGov system, assisting users in filing documents across PhilHealth, SSS, Pag-IBIG, and BIR."
      ]
    },
    {
      title: "Work Immersion (Accounting Office)",
      org: "Barangay Agoncillo (Agoncillo, Batangas)",
      date: "April 2025",
      bullets: [
        "Assisted in the Accounting Office, recording 15% of financial transactions for a community of 40,000+ residents.",
        "Assisted in issuing checks covering approximately 20% of community expenses."
      ]
    },
    {
      title: "Mentors and Mentee Program",
      org: "DLSL Musikang Lasalista (Lipa City, Batangas)",
      date: "January 2026",
      bullets: [
        "Assisted in organizing minor and major school events, increasing organizational success by 40%.",
        "Focused primarily on financial and auditing tasks for the organization."
      ]
    },
    {
      title: "Executive Treasurer Officer",
      org: "DLSL Musikang Lasalista (Lipa City, Batangas)",
      date: "July 2026 \u2013 May 2027",
      bullets: [
        "Leads the organization's financial system through structured budgeting, monthly financial reporting, and proactive cash flow management."
      ]
    }
  ],

  /* ---------- CERTIFICATIONS ----------
     `link` is optional (leave "" for none). `image` is optional too. */
  certifications: [
    { title: "", link: "" },
    { title: "", link: "" },
    { title: "", link: "" },
    { title: "", link: "" }
  ],

  /* ---------- CONTACTS ---------- */
  contacts: [
    { label: "Gmail",        value: "craignigeldeleon20@gmail.com", href: "mailto:craignigeldeleon20@gmail.com" },
    { label: "Phone Number", value: "0956-601-2607",                href: "tel:+639566012607" },
    { label: "LinkedIn",     value: "linkedin.com/in/craig-nigel-de-leon", href: "https://linkedin.com/in/craig-nigel-de-leon" },
    { label: "GitHub",       value: "github.com/NigelDeLeon20",     href: "https://github.com/NigelDeLeon20" }
  ]
};
