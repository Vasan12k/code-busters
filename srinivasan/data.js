/* ==========================================================================
   Srinivasan — sub-site content. Edit products, approach and highlights here.
   ========================================================================== */
window.STUDIO_DATA = {

  /* Leave empty to use the relative link ../hub/ baked into the HTML.
     Set to a full https URL once the hub is hosted separately. */
  hubUrl: "",

  products: [
    {
      owner: "Vasan12k", repo: "Recon.CLI", name: "Recon.CLI", category: "security", skipReadme: true,
      blurb: "A Python command-line reconnaissance toolkit for mapping a target's attack surface from the terminal.",
      tags: ["Python", "Recon", "CLI"]
    },
    {
      owner: "Vasan12k", repo: "Recon.Gui", name: "Recon.Gui", category: "security", skipReadme: true,
      blurb: "A desktop GUI for the reconnaissance workflow — run recon tasks without living in the terminal.",
      tags: ["Python", "Recon", "GUI"]
    },
    {
      owner: "Vasan12k", repo: "Vulnerability-Scanner", name: "Vulnerability Scanner", category: "security",
      blurb: "A Flask web app that scans a domain for open ports, missing security headers and a basic SQL-injection check.",
      tags: ["Python", "Flask", "AppSec"]
    },
    {
      owner: "Vasan12k", repo: "Phishing-Detection-", name: "Phishing Detection", category: "security", skipReadme: true,
      blurb: "A phishing detection project for flagging suspicious links and messages.",
      tags: ["Security", "Detection"]
    },
    {
      owner: "Vasan12k", repo: "port-scanner", name: "Port Scanner", category: "security", skipReadme: true,
      blurb: "A Python automated port scanner built for learning networking and security fundamentals.",
      tags: ["Python", "Networking", "Security"]
    },
    {
      owner: "Vasan12k", repo: "Password-Strength-Checker", name: "Password Strength Checker", category: "security",
      blurb: "A checker that scores password strength from length, case, numbers and symbols, and demonstrates how brute-force resistance works.",
      tags: ["JavaScript", "Security", "Education"]
    }
  ],

  snapshot: {
    "Vasan12k/Recon.CLI": { description: null, language: "Python", stars: 0, forks: 0, topics: [], homepage: null, updated_at: "2026-12-24T17:49:11Z" },
    "Vasan12k/Recon.Gui": { description: null, language: "Python", stars: 0, forks: 0, topics: [], homepage: null, updated_at: "2026-12-25T18:09:16Z" },
    "Vasan12k/Vulnerability-Scanner": { description: null, language: "Python", stars: 0, forks: 0, topics: [], homepage: null, updated_at: "2026-05-11T14:10:59Z" },
    "Vasan12k/Phishing-Detection-": { description: null, language: null, stars: 0, forks: 0, topics: [], homepage: null, updated_at: "2026-05-12T16:03:15Z" },
    "Vasan12k/port-scanner": { description: "Python automated port scanner for cybersecurity learning", language: "HTML", stars: 0, forks: 0, topics: [], homepage: null, updated_at: "2026-06-01T16:29:05Z" },
    "Vasan12k/Password-Strength-Checker": { description: null, language: "JavaScript", stars: 0, forks: 0, topics: [], homepage: null, updated_at: "2026-04-18T16:38:03Z" }
  },

  /* "How I work" — 3 cards, rendered after the product grid. */
  approach: [
    {
      title: "Think like the attacker",
      text: "Every feature starts with a question: how would someone misuse this? Inputs, headers, auth and access rules get checked before launch, not after."
    },
    {
      title: "Automate the boring part",
      text: "Recon and repeatable checks belong in scripts, not in memory. If a test has to be done twice, it becomes a tool."
    },
    {
      title: "Make it usable",
      text: "Tools ship with a CLI for speed and a GUI for everyone else — security work only helps when the people who need it can run it."
    }
  ],

  /* Verified highlights only — add more as they happen. */
  highlights: [
    {
      tag: "Tooling",
      title: "Recon CLI + GUI suite",
      detail: "Built Recon.CLI and Recon.Gui, a Python reconnaissance suite with terminal and desktop interfaces for mapping a target's attack surface."
    },
    {
      tag: "AppSec",
      title: "Vulnerability Scanner",
      detail: "A Flask scanner covering open-port checks, missing security headers and a basic SQL-injection test."
    },
    {
      tag: "Learning builds",
      title: "Security utilities",
      detail: "Phishing detection, password-strength analysis and an automated port scanner — small tools built to make security concepts concrete."
    }
  ]
};
