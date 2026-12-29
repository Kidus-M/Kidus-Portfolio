import { projects } from "@/data/projects";

export const profile = {
  first: "Kidus",
  last: "Mesfin",
  /** Third part of the full name, Kidus Mesfin Teferi. */
  lineage: "Teferi",
  /** The name in Ge'ez script, in the same order as `names`. */
  geez: "ቅዱስ መስፍን ተፈሪ",
  names: [
    { latin: "Kidus", geez: "ቅዱስ", role: "Given name" },
    { latin: "Mesfin", geez: "መስፍን", role: "Father's name" },
    { latin: "Teferi", geez: "ተፈሪ", role: "Grandfather's name" },
  ],
  role: "Software Engineer",
  /** Current post, shown beside the general role. */
  position: { title: "Head of Technical Support", company: "Shomri & kPhone" },
  location: "Addis Ababa, Ethiopia",
  timezone: "Africa/Addis_Ababa",
  utc: "UTC+03:00",
  email: "kidusmesfinteferi@gmail.com",
  available: true,
  statement:
    "I design, build, and ship the whole thing — interface, services, data, and delivery.",
  intro:
    "Systems-minded engineer working end to end across web, mobile, backend, and applied AI.",
};

export const socials = [
  { href: "https://github.com/Kidus-M", label: "GitHub", handle: "Kidus-M", icon: "github" },
  { href: "https://www.linkedin.com/in/kidus-m", label: "LinkedIn", handle: "kidus-m", icon: "linkedin" },
  { href: "https://codeforces.com/profile/KidusMesfin", label: "Codeforces", handle: "KidusMesfin", icon: "codeforces" },
  { href: "https://leetcode.com/u/Kidus_Mesfin/", label: "LeetCode", handle: "Kidus_Mesfin", icon: "leetcode" },
  { href: "https://t.me/kidus_mesfin", label: "Telegram", handle: "kidus_mesfin", icon: "telegram" },
  { href: "https://www.instagram.com/kidus._.m", label: "Instagram", handle: "kidus._.m", icon: "instagram" },
];

/** Read aloud, one word at a time, as the section scrubs past. */
export const manifesto =
  "Most products break at the seams — where the interface meets the service, where the service meets the data, where the whole thing meets production. I work across those seams. I build systems that hold together end to end, and I stay with them until they ship.";

export const capabilities = [
  {
    index: "01",
    title: "Product Engineering",
    detail:
      "I take a product from idea to launch across the interface, backend, data, and deployment, so one person can own the whole build.",
    tools: ["React", "Next.js", "TypeScript", "Node.js"],
    work: ["MaruCheck", "Equb", "StreamSynx", "Oz Kitchen", "LendLoop", "DevApps"],
  },
  {
    index: "02",
    title: "Mobile Apps",
    detail:
      "I build Flutter and React Native apps for customers and staff, with accounts, payments, and push notifications that work in real use.",
    tools: ["Flutter", "React Native", "Firebase", "Stripe"],
    work: ["Orit Tej", "StreamSynx", "Prepx", "Blue Cloud"],
  },
  {
    index: "03",
    title: "Systems Architecture",
    detail:
      "I design the data models, APIs, and real-time systems that keep customers, staff, and partners working from the same live information.",
    tools: ["FastAPI", "PostgreSQL", "Supabase", "Convex", "Redis"],
    work: ["Oz Kitchen", "Prepx", "Orit Tej", "Series Streaming Platform"],
  },
  {
    index: "04",
    title: "Applied AI",
    detail:
      "I add AI to products in ways you can check, from research and outreach tools to independent testing of code written by AI agents.",
    tools: ["MCP", "OpenRouter", "Context Pipelines", "Evaluation"],
    work: ["MaruCheck", "ProspectAI", "FPL Bot"],
  },
  {
    index: "05",
    title: "Data & Machine Learning",
    detail:
      "I train models and build research tools on messy real data, then test them on data they have not seen so you know what a result is worth.",
    tools: ["PyTorch", "TensorFlow", "scikit-learn", "pandas", "DuckDB"],
    work: ["Recruit Intel", "XAU/USD Backtester", "Road Crash Severity Model"],
  },
  {
    index: "06",
    title: "Smart Contracts & Web3",
    detail:
      "I write and harden Solidity contracts with full test coverage, fuzzing, invariants, and a written record of the risks, then build the app people use them through.",
    tools: ["Solidity", "Foundry", "OpenZeppelin", "wagmi", "viem"],
    work: ["Equb"],
  },
  {
    index: "07",
    title: "Automation & Integrations",
    detail:
      "I connect payments, sign-in, messaging, and internal tools so routine work like reminders, notifications, and handoffs runs on its own.",
    tools: ["n8n", "Stripe", "Chapa", "Clerk", "Telegram Bots"],
    work: ["LendLoop", "Oz Kitchen", "Orit Tej", "FPL Bot"],
  },
  {
    index: "08",
    title: "Security & Quality",
    detail:
      "I enforce access on the server, sign and verify what systems send each other, and add the automated tests that catch problems before release.",
    tools: ["Playwright", "pytest", "Semgrep", "Row-Level Security"],
    work: ["MaruCheck", "Equb", "LendLoop", "Orit Tej", "XAU/USD Backtester"],
  },
  {
    index: "09",
    title: "Delivery & Team Leadership",
    detail:
      "I set up CI/CD and cloud deployments, lead the work through release, and mentor developers along the way. At Andro Solutions this cut deployment time by 40%.",
    tools: ["Docker", "AWS", "Vercel", "GitHub Actions"],
    work: ["Andro Solutions", "Oz Kitchen", "MaruCheck"],
  },
];

export const metrics = [
  { value: 4, suffix: "+", label: "Years building" },
  { value: projects.length, suffix: "", label: "Projects built" },
  { value: 1000, suffix: "+", label: "Problems solved" },
  { value: 1726, suffix: "", label: "Codeforces peak" },
];

export const proof = {
  headline: "Algorithmic thinking, proven under pressure.",
  body: "Beyond product work, I keep the fundamentals sharp through contests and high-volume algorithm practice — decomposition, implementation speed, and holding a solution in your head under a clock.",
  profiles: [
    {
      platform: "Codeforces",
      handle: "KidusMesfin",
      rank: "Expert",
      value: 1726,
      valueLabel: "Peak rating",
      secondary: "234 problems solved · 8 rated contests",
      href: "https://codeforces.com/profile/KidusMesfin",
      icon: "codeforces",
    },
    {
      platform: "LeetCode",
      handle: "Kidus_Mesfin",
      rank: "Consistent",
      value: 1000,
      suffix: "+",
      valueLabel: "Problems solved",
      secondary: "156 hard · 573 medium · 272 easy",
      href: "https://leetcode.com/u/Kidus_Mesfin/",
      icon: "leetcode",
    },
  ],
  strengths: ["Data structures", "Algorithms", "Contests", "Optimization", "Decomposition"],
};

export const navLinks = [
  { href: "#index", label: "Index" },
  { href: "#work", label: "Work" },
  { href: "#path", label: "Path" },
  { href: "#stack", label: "Stack" },
  { href: "#proof", label: "Proof" },
  { href: "#contact", label: "Contact" },
];

export const fullName = `${profile.first} ${profile.last} ${profile.lineage}`;
export const shortName = `${profile.first} ${profile.last}`;

/**
 * Plain questions and direct answers. Rendered on the page and mirrored as
 * FAQPage structured data so answer engines can quote them verbatim.
 */
export const faq = [
  {
    question: `Who is ${shortName}?`,
    answer: `${shortName} (full name ${fullName}) is a software engineer based in ${profile.location}, and ${profile.position.title} at ${profile.position.company}. Kidus builds complete products across web, mobile, backend, applied AI, and smart contracts, from the interface down to the data model and deployment.`,
  },
  {
    question: `Is ${shortName} the same person as ${fullName}?`,
    answer: `Yes. ${shortName} is the short form of the full name ${fullName} (${profile.geez} in Ge'ez script). Both refer to the same person.`,
  },
  {
    question: `What does ${shortName} build?`,
    answer: `End-to-end software products: Next.js and React web apps, Flutter and React Native mobile apps, FastAPI and Node.js backends, applied AI tools, and audited Solidity smart contracts. Recent work includes ${projects
      .slice(0, 4)
      .map((p) => p.title)
      .join(", ")}.`,
  },
  {
    question: `Where is ${shortName} based, and is Kidus available for work?`,
    answer: `Kidus works from ${profile.location} (${profile.utc}) and collaborates remotely with teams worldwide. ${
      profile.available
        ? "Kidus is currently available for freelance, contract, and full-time engineering work."
        : "Kidus is not taking on new work right now."
    }`,
  },
  {
    question: `How do I contact ${shortName}?`,
    answer: `Email ${profile.email}, use the contact form on this site, or reach out on LinkedIn (linkedin.com/in/kidus-m) or GitHub (github.com/Kidus-M).`,
  },
];
