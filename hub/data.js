/* ==========================================================================
   Hub content — edit this file to update products, case studies or links.
   - products: which repos to show, their category and one-line blurb
   - snapshot: offline fallback values captured from the GitHub API
   - cases: the "What we did" section (IQ3, PW)
   - personUrls: optional hosted URLs for the three sub-sites
   ========================================================================== */
window.STUDIO_DATA = {

  /* Optional: replace the relative sub-site links with hosted URLs once deployed.
     Example: { abishake: "https://abishake.example.com/", prabhagaran: "...", srinivasan: "..." } */
  personUrls: {},

  products: [
    {
      owner: "Abishake01", repo: "ai-job-hunter", name: "AI Job Hunter", category: "ai",
      blurb: "AI-assisted job-search workspace that scores roles against your profile, drafts personalised outreach and tracks every application — nothing is sent without you.",
      tags: ["Next.js", "TypeScript", "Postgres", "AI"]
    },
    {
      owner: "Abishake01", repo: "EMS", name: "Employee Management System", category: "web", skipReadme: true,
      blurb: "A live employee management system for staff records and day-to-day admin workflows.",
      tags: ["TypeScript", "Web App", "Vercel"]
    },
    {
      owner: "Prabhagaran2004", repo: "VaultX", name: "VaultX", category: "web3",
      blurb: "A decentralized time-capsule DApp: files are encrypted, pinned to IPFS and registered on-chain — Rust/Axum API, Next.js UI and a Hardhat contract.",
      tags: ["Next.js", "Rust", "Solidity", "IPFS"]
    },
    {
      owner: "Prabhagaran2004", repo: "Digital_Twin", name: "Digital Twin", category: "ai",
      blurb: "An AI-powered digital-twin chat app: a persona dashboard with real-time conversation, XP and quick actions, built with React and Framer Motion.",
      tags: ["React", "AI", "Framer Motion"]
    },
    {
      owner: "Prabhagaran2004", repo: "Kalpataru", name: "Kalpataru", category: "web",
      blurb: "A live TypeScript web application shipped and running on Vercel.",
      tags: ["TypeScript", "Web App", "Vercel"]
    },
    {
      owner: "Vasan12k", repo: "Recon.Gui", name: "Recon.Gui", category: "security", skipReadme: true,
      blurb: "A desktop GUI for the reconnaissance workflow — run recon tasks without living in the terminal.",
      tags: ["Python", "Recon", "GUI"]
    },
    {
      owner: "Vasan12k", repo: "Recon.CLI", name: "Recon.CLI", category: "security", skipReadme: true,
      blurb: "A Python command-line reconnaissance toolkit for mapping a target's attack surface from the terminal.",
      tags: ["Python", "Recon", "CLI"]
    },
    {
      owner: "Abishake01", repo: "medchain-ai", name: "MedChain.AI", category: "web3",
      blurb: "A decentralized healthcare platform combining wallet login, patient and doctor dashboards, AI health chat and on-chain record verification.",
      tags: ["Solidity", "Web3", "AI", "Supabase"]
    },
    {
      owner: "Abishake01", repo: "Token-Launchpad", name: "Token Launchpad", category: "web3",
      blurb: "A token launchpad interface built with Next.js for creating and launching tokens.",
      tags: ["Next.js", "TypeScript", "Web3"]
    }
  ],

  /* Offline fallback snapshot — refreshed live from the GitHub API on every visit. */
  snapshot: {
    "Abishake01/ai-job-hunter": { description: null, language: "TypeScript", stars: 0, forks: 0, topics: [], homepage: "https://ai-job-hunter-six-peach.vercel.app", updated_at: "2026-11-16T12:21:04Z" },
    "Abishake01/EMS": { description: null, language: "TypeScript", stars: 0, forks: 0, topics: [], homepage: "https://ems-nine-ebon.vercel.app", updated_at: "2025-06-06T06:26:14Z" },
    "Prabhagaran2004/VaultX": { description: null, language: "TypeScript", stars: 0, forks: 0, topics: [], homepage: "https://vault-x-nu.vercel.app/", updated_at: "2026-05-12T15:36:21Z" },
    "Prabhagaran2004/Digital_Twin": { description: null, language: "JavaScript", stars: 0, forks: 0, topics: [], homepage: "https://digital-twin-six.vercel.app/", updated_at: "2026-01-29T17:35:48Z" },
    "Prabhagaran2004/Kalpataru": { description: null, language: "TypeScript", stars: 0, forks: 0, topics: [], homepage: "https://kalpataru-nu.vercel.app/", updated_at: "2025-08-27T10:44:37Z" },
    "Vasan12k/Recon.Gui": { description: null, language: "Python", stars: 0, forks: 0, topics: [], homepage: null, updated_at: "2026-12-25T18:09:16Z" },
    "Vasan12k/Recon.CLI": { description: null, language: "Python", stars: 0, forks: 0, topics: [], homepage: null, updated_at: "2026-12-24T17:49:11Z" },
    "Abishake01/medchain-ai": { description: null, language: "Solidity", stars: 0, forks: 0, topics: [], homepage: null, updated_at: "2025-09-01T12:09:04Z" },
    "Abishake01/Token-Launchpad": { description: null, language: "TypeScript", stars: 0, forks: 0, topics: [], homepage: null, updated_at: "2025-08-25T09:41:53Z" }
  },

  /* "What we did" — fill in the real details for IQ3 and PW.
     TODO(content): challenge, built, result, stack, link are empty until you send them.
     Rows with empty text render as a subtle "Details coming soon." placeholder. */
  cases: [
    {
      tag: "Case study 01",
      name: "IQ3",
      summary: "Full write-up coming soon — the brief, what we built and the outcome for IQ3 will be published here shortly.",
      challenge: "",
      built: "",
      result: "",
      stack: [],
      link: ""
    },
    {
      tag: "Case study 02",
      name: "PW",
      summary: "Full write-up coming soon — the brief, what we built and the outcome for PW will be published here shortly.",
      challenge: "",
      built: "",
      result: "",
      stack: [],
      link: ""
    }
  ]
};
