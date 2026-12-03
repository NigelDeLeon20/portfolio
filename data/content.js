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

  /* ---------- EXPERIENCE (slides left/right like a deck of cards) ---------- */
  experience: [
    { title: "Title", description: "Description", date: "Date" },
    { title: "Title", description: "Description", date: "Date" },
    { title: "Title", description: "Description", date: "Date" },
    { title: "Title", description: "Description", date: "Date" },
    { title: "Title", description: "Description", date: "Date" },
    { title: "Title", description: "Description", date: "Date" }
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
