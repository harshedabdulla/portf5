export const navItems = [
  { name: "About", link: "#about" },
  { name: "Projects", link: "#projects" },
  { name: "Experience", link: "#experience" },
  { name: "Contact", link: "#contact" },
];

export const gridItems = [
  {
    id: 1,
    title: "Secure smart contracts for tokenization, account abstraction and DeFi.",
    description: "",
    className: "lg:col-span-3 md:col-span-6 md:row-span-4 lg:min-h-[60vh]",
    imgClassName: "w-full h-full opacity-50 grayscale",
    titleClassName: "justify-end text-neutral-100",
    img: "/b1.jpg",
    spareImg: "",
  },
  {
    id: 2,
    title: "Remote-ready: async, written-first, based in Kerala (IST).",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-2",
    imgClassName: "",
    titleClassName: "justify-start text-neutral-100",
    img: "",
    spareImg: "",
  },
  {
    id: 3,
    title: "My tech stack",
    description: "What I ship with",
    className: "lg:col-span-2 md:col-span-3 md:row-span-2",
    imgClassName: "",
    titleClassName: "justify-center text-neutral-100",
    img: "",
    spareImg: "",
  },
  {
    id: 4,
    title: "Two years in blockchain: Kireap and Elna.ai.",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-1",
    imgClassName: "",
    titleClassName: "justify-start text-neutral-100",
    img: "/grid.svg",
    spareImg: "/b4.svg",
  },
  {
    id: 5,
    title: "Currently building an ERC-4337 Account Abstraction Wallet",
    description: "The Inside Scoop",
    className: "md:col-span-3 md:row-span-2",
    imgClassName: "absolute right-0 bottom-0 md:w-96 w-60 opacity-30 grayscale",
    titleClassName: "justify-center md:justify-start lg:justify-center text-neutral-100",
    img: "/b5.svg",
    spareImg: "/grid.svg",
  },
  {
    id: 6,
    title: "Hiring for a remote blockchain role?",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-1",
    imgClassName: "",
    titleClassName: "justify-center md:max-w-full max-w-60 text-center text-neutral-100",
    img: "",
    spareImg: "",
  },
];

export const projects = [
  {
    id: 0,
    title: "MEVA Protocol",
    year: "2026",
    meta: "Solidity · TypeScript · MEV bots · Sepolia",
    featured: true,
    des: "Taxes MEV extraction and pays it back to the users who got sandwiched or front-run. Solidity contracts verified on Sepolia, custom tax bots and a live demo.",
    img: "https://images.unsplash.com/photo-1569242715508-2b2c16003a4a?q=80&w=800&auto=format&fit=crop",
    iconLists: ["/re.svg", "/tail.svg", "/solana.svg"],
    link: "https://github.com/harshedabdulla/meva",
  },
  {
    id: 1,
    title: "SME Lending Protocol",
    year: "2025",
    meta: "Solidity · Hardhat · Fastify · React",
    featured: true,
    des: "Prism Finance: DAO-governed, undercollateralized lending for small businesses, with on-chain credit scoring, variable interest curves and automated liquidations. Solidity + Hardhat, Fastify API, React front end.",
    img: "https://images.unsplash.com/photo-1765924311382-fa60a7461050?q=80&w=800&auto=format&fit=crop",
    iconLists: ["/re.svg", "/tail.svg"],
    link: "https://github.com/harshedabdulla/sme-lending-protocol",
  },
  {
    id: 6,
    title: "Wallet Watcher",
    year: "2026",
    meta: "TypeScript · ethers v6 · Fastify · PostgreSQL",
    des: "A custody backend slice: deterministic HD wallets (BIP-44), balance tracking on Sepolia, and an EIP-1559 withdrawal builder behind a Fastify API. Hexagonal design, tested with in-memory fakes.",
    img: "https://images.unsplash.com/photo-1759083937558-e81d4e949a4d?q=80&w=800&auto=format&fit=crop",
    iconLists: ["/ts.svg", "/nodejs.svg", "/dock.svg"],
    link: "https://github.com/harshedabdulla/wallet-watcher",
  },
  {
    id: 2,
    title: "Consensus Sentry",
    year: "2024",
    meta: "Rust · Python · TypeScript · Docker",
    des: "Verifiable infrastructure for AI guardrails: every refusal or edit carries a signed record of which rule applied, who wrote it and which version ran, so anyone can audit it.",
    img: "https://images.unsplash.com/photo-1772005043749-4264ab66dd7e?q=80&w=800&auto=format&fit=crop",
    iconLists: ["/icp.png", "/re.svg", "/tail.svg", "/nodejs.svg"],
    link: "https://github.com/harshedabdulla/consensus-sentry",
  },
  {
    id: 3,
    title: "LearnMate AI",
    year: "2023",
    meta: "React · AWS Lambda · OpenAI · Docker",
    des: "AI-powered learning platform designed to empower students from diverse backgrounds and learning abilities.",
    img: "https://images.unsplash.com/photo-1767917120465-958510143c16?q=80&w=800&auto=format&fit=crop",
    iconLists: ["/re.svg", "/tail.svg", "/dock.svg", "/cloud.svg", "/lambda.svg", "/gpt.svg"],
    link: "https://intel-hack.pages.dev",
  },
  {
    id: 5,
    title: "Oracle Aggregator",
    year: "2024",
    meta: "Chainlink · Pyth · React · Tailwind",
    des: "Web-based Oracle Aggregator Dashboard displaying real-time cryptocurrency price data from Chainlink and Pyth.",
    img: "https://images.unsplash.com/photo-1684837680781-a834ecacd9cb?q=80&w=800&auto=format&fit=crop",
    iconLists: ["/re.svg", "/tail.svg", "/bitcoin.svg", "/solana.svg", "/coinbase.svg"],
    link: "https://oracle-aggregator-pearl.vercel.app",
  },
];

export const testimonials = [
  {
    quote: "Won the Arkane track at ETHIndia.",
    name: "ETHIndia • 2024",
    title: "Track winner",
  },
  {
    quote: "Built an AI dApp on the Internet Computer in Rust.",
    name: "Elna.ai DeAI Hackathon • 2024",
    title: "2nd prize",
  },
  {
    quote: "First place overall.",
    name: "BeachHack 5 • 2022",
    title: "1st prize",
  },
  {
    quote: "Built with Intel's oneAPI AI toolkits.",
    name: "Intel oneAPI Hackathon • 2023",
    title: "Runner-up",
  },
  {
    quote: "Second place.",
    name: "TCS Hackathon • 2022",
    title: "2nd prize",
  },
];

export const companies = [
  {
    id: 1,
    name: "Elna.ai",
    img: "/elna.png",
    nameImg: "/elna.png",
  },
  {
    id: 2,
    name: "intelo",
    img: "/app.svg",
    nameImg: "/intelo.png",
  },
  {
    id: 3,
    name: "natpac",
    img: "/host.svg",
    nameImg: "/natpac.webp",
  },
  {
    id: 4,
    name: "xena",
    img: "/s.svg",
    nameImg: "/xena.png",
  },
];

export const workExperience = [
  {
    id: 1,
    title: "Blockchain Developer",
    company: "Kireap · on-site",
    desc: "Reserve-backed ERC-20 issuance on Polygon with admin mint/burn and compliance-aware supply. Token distribution engine with vesting and batch claims. ERC-4337 wallet layer: WebAuthn smart accounts, session keys, paymaster and gasless flows. Hyperledger Fabric traceability on AWS EKS, plus Fastify/Node.js services.",
    time: "Apr 2025 - Dec 2026",
    className: "md:col-span-2",
    thumbnail: "/kireap.png",
  },
  {
    id: 2,
    title: "Rust Developer",
    company: "Elna.ai · remote",
    desc: "Migrated canister backend from Motoko to Rust/Wasm on Internet Computer, optimizing cryptographic serialization and stable memory management. Reduced memory footprint by 30%.",
    time: "Jan 2025 - Mar 2025",
    className: "md:col-span-2",
    thumbnail: "/elna.png",
  },
  {
    id: 3,
    title: "Blockchain Developer Intern",
    company: "Elna.ai · remote",
    desc: "Built dApp on Internet Computer with wallet-based authentication, on-chain content storage via certified asset canisters, and decentralized access control.",
    time: "Jun 2024 - Aug 2024",
    className: "md:col-span-2",
    thumbnail: "/elna.png",
  },
];

export const socialMedia = [
  {
    id: 1,
    name: "GitHub",
    img: "/git.svg",
    link: "https://github.com/harshedabdulla"
  },
  {
    id: 2,
    name: "X",
    img: "/twit.svg",
    link: "https://twitter.com/harshedabdulla"
  },
  {
    id: 3,
    name: "LinkedIn",
    img: "/link.svg",
    link: "https://www.linkedin.com/in/harshed-abdulla/"
  },
];