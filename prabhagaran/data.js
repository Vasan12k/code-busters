/* ==========================================================================
   Prabhagaran — sub-site content. Edit products, approach and highlights here.
   ========================================================================== */
window.STUDIO_DATA = {

  /* Leave empty to use the relative link ../hub/ baked into the HTML.
     Set to a full https URL once the hub is hosted separately. */
  hubUrl: "",

  products: [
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
      owner: "Prabhagaran2004", repo: "Multi_Agent", name: "Cricket Team AI", category: "ai", skipReadme: true,
      blurb: "A multi-agent AI system for cricket team queries, shipped as a live web app.",
      tags: ["AI", "Multi-Agent", "JavaScript"]
    },
    {
      owner: "Prabhagaran2004", repo: "Real-time-Chat-App", name: "Real-time Chat App", category: "web",
      blurb: "A MERN-stack chat app with JWT auth, Socket.IO real-time messaging, profile photos and Cloudinary image sharing.",
      tags: ["React", "Node.js", "MongoDB", "Socket.IO"]
    },
    {
      owner: "Prabhagaran2004", repo: "Dataset-Marketplace", name: "Dataset Marketplace", category: "web3",
      blurb: "A decentralized dataset marketplace on 0G Chain — upload, list, buy and download datasets with MetaMask login, 0G Storage and on-chain access control.",
      tags: ["Next.js", "TypeScript", "Solidity", "0G"]
    }
  ],

  snapshot: {
    "Prabhagaran2004/VaultX": { description: null, language: "TypeScript", stars: 0, forks: 0, topics: [], homepage: "https://vault-x-nu.vercel.app/", updated_at: "2026-05-12T15:36:21Z" },
    "Prabhagaran2004/Digital_Twin": { description: null, language: "JavaScript", stars: 0, forks: 0, topics: [], homepage: "https://digital-twin-six.vercel.app/", updated_at: "2026-01-29T17:35:48Z" },
    "Prabhagaran2004/Kalpataru": { description: null, language: "TypeScript", stars: 0, forks: 0, topics: [], homepage: "https://kalpataru-nu.vercel.app/", updated_at: "2025-08-27T10:44:37Z" },
    "Prabhagaran2004/Multi_Agent": { description: null, language: "JavaScript", stars: 0, forks: 0, topics: [], homepage: "https://multi-agent-chi.vercel.app/", updated_at: "2025-11-26T16:20:27Z" },
    "Prabhagaran2004/Real-time-Chat-App": { description: "Real-time Chat Application using MERN stack", language: "JavaScript", stars: 0, forks: 0, topics: [], homepage: "https://real-time-chat-app-2q0i.onrender.com/", updated_at: "2025-07-24T11:47:07Z" },
    "Prabhagaran2004/Dataset-Marketplace": { description: null, language: "TypeScript", stars: 0, forks: 0, topics: [], homepage: null, updated_at: "2026-02-06T16:33:19Z" }
  },

  /* "How I work" — 3 cards, rendered after the product grid. */
  approach: [
    {
      title: "Real-time by default",
      text: "If a user is waiting for a refresh, the product is already behind. Chat, dashboards and AI replies update as things happen."
    },
    {
      title: "Own the whole stack",
      text: "UI, API, database and contract — one developer who can trace a bug from the button click to the chain and back."
    },
    {
      title: "Freelancer's discipline",
      text: "Clear scope, working demos and shipped deadlines. You see progress in a live link, not in a status report."
    }
  ],

  /* Verified highlights only — add more as they happen. */
  highlights: [
    {
      tag: "Hackathons",
      title: "Web3 hackathon winner",
      detail: "Winning team in a Web3 hackathon with a working on-chain build."
    },
    {
      tag: "Education",
      title: "JEC · Class of 2026",
      detail: "Engineering student from Chennai, building and freelancing alongside coursework."
    },
    {
      tag: "Shipping",
      title: "Live products",
      detail: "VaultX, Digital Twin, Kalpataru, a multi-agent assistant and a 0G dataset marketplace are deployed and publicly usable."
    }
  ]
};
