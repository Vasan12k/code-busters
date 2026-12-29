/* ==========================================================================
   Abishake — sub-site content. Edit products, approach and highlights here.
   ========================================================================== */
window.STUDIO_DATA = {

  /* Leave empty to use the relative link ../hub/ baked into the HTML.
     Set to a full https URL once the hub is hosted separately. */
  hubUrl: "",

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
      owner: "Abishake01", repo: "PosApp", name: "POS App", category: "web", skipReadme: true,
      blurb: "A point-of-sale web app covering sign-in and counter billing, built as a working retail demo with Vite, React and TypeScript.",
      tags: ["React", "TypeScript", "Vite"]
    },
    {
      owner: "Abishake01", repo: "Token-Launchpad", name: "Token Launchpad", category: "web3",
      blurb: "A token launchpad interface built with Next.js for creating and launching tokens.",
      tags: ["Next.js", "TypeScript", "Web3"]
    },
    {
      owner: "Abishake01", repo: "EventExplorer.AI", name: "Event Explorer AI", category: "ai",
      blurb: "An event discovery app for exploring what's on, built as a React + Vite web experience.",
      tags: ["React", "Vite", "JavaScript"]
    },
    {
      owner: "Abishake01", repo: "medchain-ai", name: "MedChain.AI", category: "web3",
      blurb: "A decentralized healthcare platform combining wallet login, patient and doctor dashboards, AI health chat and on-chain record verification.",
      tags: ["Solidity", "Web3", "AI", "Supabase"]
    }
  ],

  snapshot: {
    "Abishake01/ai-job-hunter": { description: null, language: "TypeScript", stars: 0, forks: 0, topics: [], homepage: "https://ai-job-hunter-six-peach.vercel.app", updated_at: "2026-11-16T12:21:04Z" },
    "Abishake01/EMS": { description: null, language: "TypeScript", stars: 0, forks: 0, topics: [], homepage: "https://ems-nine-ebon.vercel.app", updated_at: "2025-06-06T06:26:14Z" },
    "Abishake01/PosApp": { description: "user - abi, pwd -123", language: "TypeScript", stars: 0, forks: 0, topics: [], homepage: "https://pos-app-bice.vercel.app", updated_at: "2025-04-28T16:31:49Z" },
    "Abishake01/Token-Launchpad": { description: null, language: "TypeScript", stars: 0, forks: 0, topics: [], homepage: null, updated_at: "2025-08-25T09:41:53Z" },
    "Abishake01/EventExplorer.AI": { description: null, language: "JavaScript", stars: 0, forks: 0, topics: [], homepage: "https://event-explorer-ai.vercel.app", updated_at: "2025-01-07T10:11:44Z" },
    "Abishake01/medchain-ai": { description: null, language: "Solidity", stars: 0, forks: 0, topics: [], homepage: null, updated_at: "2025-09-01T12:09:04Z" }
  },

  /* "How I work" — 3 cards, rendered after the product grid. */
  approach: [
    {
      title: "Ship the live demo",
      text: "If it isn't deployed and usable, it isn't done. Every project here has a real interface someone can open and click through."
    },
    {
      title: "AI with a human in the loop",
      text: "Automation should score, draft and suggest — not send or apply behind your back. The person stays in control of every action."
    },
    {
      title: "Hackathon speed, production habits",
      text: "Four Web3 hackathons taught me to scope fast and finish; production projects taught me to keep it typed, tested and maintainable."
    }
  ],

  /* Verified highlights only — add more as they happen. */
  highlights: [
    {
      tag: "Hackathons",
      title: "4× Web3 hackathon winner",
      detail: "Winning teams across four Web3 hackathons, taking ideas from concept to working demo."
    },
    {
      tag: "Community",
      title: "LazAI Ambassador",
      detail: "Ambassador for the LazAI ecosystem, building with the Alith agent framework and on-chain AI tooling."
    },
    {
      tag: "Shipping",
      title: "Live products, not prototypes",
      detail: "AI Job Hunter, Employee Management System, POS App and Event Explorer are deployed and publicly usable."
    }
  ]
};
