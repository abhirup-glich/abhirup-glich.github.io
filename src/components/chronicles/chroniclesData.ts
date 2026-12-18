export type ChronicleSceneType =
  | "origin"
  | "architect"
  | "machine"
  | "shadow"
  | "interface"
  | "intelligence"
  | "network"
  | "convergence";

export interface ChroniclePalette {
  bg: string;
  accent: string;
  accentSoft: string;
  secondary: string;
  particle: string;
  fogA: string;
  fogB: string;
  beamColor: string;
}

export interface ChronicleChapterData {
  id: number;
  number: string;
  slug: string;
  sceneType: ChronicleSceneType;
  title: string;
  subtitle: string;
  locationCode: string;
  narrative: {
    text: string;
    highlight?: string;
    after?: string;
  }[];
  skills: string[];
  ambientCode: string[];
  palette: ChroniclePalette;
  isConvergence?: boolean;
}

export const CHRONICLES_CHAPTERS: ChronicleChapterData[] = [
  {
    id: 1,
    number: "01",
    slug: "the-origin",
    sceneType: "origin",
    title: "The Origin",
    subtitle: "Where silence turned into logic.",
    locationCode: "SECTOR 01 // 03:14 UTC",
    narrative: [
      {
        text: "Every system begins in a quiet room lit only by cold glass. Before frameworks or networks existed in his mind, there was only curiosity — watching raw symbols answer back when arranged with precision.",
      },
      {
        text: "He traced how instructions became behavior, shaping logic line by line through ",
        highlight: "Python & Java",
        after:
          " — mastering programming logic and computer fundamentals from the ground up, learning not just to write syntax, but to think inside the machine's rules.",
      },
    ],
    skills: [
      "Python",
      "Java",
      "Programming Logic",
      "Computer Fundamentals",
    ],
    ambientCode: [
      "def awaken(signal): return signal.compile()",
      "01001111 01010010 01001001 01000111",
      "public static void main(String[] args)",
      "while True: observe(); reason(); build()",
      "MEMORY.ALLOC -> OK [0x004F]",
    ],
    palette: {
      bg: "#040914",
      accent: "#7CC4FF",
      accentSoft: "#E6F1FF",
      secondary: "#9FB3C8",
      particle: "124, 196, 255",
      fogA: "rgba(37, 99, 235, 0.28)",
      fogB: "rgba(203, 213, 225, 0.16)",
      beamColor: "rgba(186, 220, 255, 0.18)",
    },
  },
  {
    id: 2,
    number: "02",
    slug: "the-architect",
    sceneType: "architect",
    title: "The Architect",
    subtitle: "Turning invisible logic into worlds people walk through.",
    locationCode: "SECTOR 02 // SKYLINE GRID",
    narrative: [
      {
        text: "Stepping beyond the terminal, code stopped living solely in text. Glass monoliths of layout, motion, and typography rose around him — a city engineered from pixels and state.",
      },
      {
        text: "He structured foundations with ",
        highlight: "HTML, CSS & JavaScript",
        after:
          ", scaling them into living, reactive interfaces powered by React.js and Next.js — where every transition moved with intention.",
      },
    ],
    skills: [
      "HTML",
      "CSS",
      "JavaScript",
      "React.js",
      "Next.js",
      "Frontend Development",
    ],
    ambientCode: [
      "<section className=\"digital-skyline\">",
      "const [frame, setFrame] = useState(0)",
      "export default async function Route()",
      "backdrop-filter: blur(20px)",
      "grid-template-columns: repeat(12, 1fr)",
    ],
    palette: {
      bg: "#030B14",
      accent: "#00E5FF",
      accentSoft: "#D6FAFF",
      secondary: "#0284C7",
      particle: "0, 229, 255",
      fogA: "rgba(0, 229, 255, 0.24)",
      fogB: "rgba(14, 165, 233, 0.18)",
      beamColor: "rgba(0, 229, 255, 0.2)",
    },
  },
  {
    id: 3,
    number: "03",
    slug: "the-machine",
    sceneType: "machine",
    title: "The Machine",
    subtitle: "Precision engines built beneath the glass.",
    locationCode: "SECTOR 03 // CORE FOUNDRY",
    narrative: [
      {
        text: "A surface is only as dependable as the machinery driving it. Inside the steel foundry, he stopped thinking only in pages and began architecting complete desktop systems and native engines.",
      },
      {
        text: "Bridging rapid desktop development in ",
        highlight: "Python, PySide6, Rust & Java",
        after:
          ", he assembled software architecture built to run offline, stay responsive, and endure.",
      },
    ],
    skills: [
      "Python",
      "Rust",
      "Java",
      "PySide6",
      "Desktop Application Development",
      "Software Architecture",
    ],
    ambientCode: [
      "fn dispatch(cmd: Packet) -> Result<(), Err>",
      "QApplication.setHighDpiScaleFactor()",
      "thread::spawn(move || pipeline.run())",
      "ARCH // WORKER_POOL -> ACTIVE",
      "struct EngineCore { latency_ms: f32 }",
    ],
    palette: {
      bg: "#070614",
      accent: "#9D8CFF",
      accentSoft: "#ECE8FF",
      secondary: "#5B8CFF",
      particle: "157, 140, 255",
      fogA: "rgba(109, 40, 217, 0.28)",
      fogB: "rgba(59, 130, 246, 0.2)",
      beamColor: "rgba(157, 140, 255, 0.2)",
    },
  },
  {
    id: 4,
    number: "04",
    slug: "the-shadow",
    sceneType: "shadow",
    title: "The Shadow",
    subtitle: "To defend a system, first learn where it fractures.",
    locationCode: "SECTOR 04 // RESTRICTED SUBNET",
    narrative: [
      {
        text: "Beneath the architecture lay blind spots no wireframe ever shows. Crimson telemetry flickered across the dark room — open ports, stray headers, unguarded paths waiting to be tested.",
      },
      {
        text: "Through controlled ",
        highlight: "TryHackMe labs & Burp Suite",
        after:
          ", he practiced web application security, reconnaissance, vulnerability assessment, and the quiet discipline of ethical hacking.",
      },
    ],
    skills: [
      "Cybersecurity Fundamentals",
      "Ethical Hacking",
      "TryHackMe Labs",
      "Burp Suite",
      "Web Application Security",
      "Reconnaissance",
      "Vulnerability Assessment",
    ],
    ambientCode: [
      "GET /api/auth/check HTTP/2",
      "ALERT // ANOMALY VECTOR FLAGGED",
      "nmap -sV -p- target.lab",
      "Burp Proxy :: Intercept ON",
      "STATUS: OWASP TOP 10 AUDIT",
    ],
    palette: {
      bg: "#0B0304",
      accent: "#FF4655",
      accentSoft: "#FFE3E6",
      secondary: "#991B1B",
      particle: "255, 70, 85",
      fogA: "rgba(185, 28, 28, 0.3)",
      fogB: "rgba(255, 70, 85, 0.16)",
      beamColor: "rgba(255, 70, 85, 0.18)",
    },
  },
  {
    id: 5,
    number: "05",
    slug: "the-interface",
    sceneType: "interface",
    title: "The Interface",
    subtitle: "Clarity forged out of noise.",
    locationCode: "SECTOR 05 // ATELIER DECK",
    narrative: [
      {
        text: "Raw power overwhelms when left unshaped. Warm amber light swept across fragmented planes, aligning them into rhythm, hierarchy, and unmistakable visual calm.",
      },
      {
        text: "Drafting interactive systems in ",
        highlight: "Figma & UI/UX Design",
        after:
          ", and refining every frame through image and video editing, he turned complex technical workflows into experiences people genuinely want to inhabit.",
      },
    ],
    skills: [
      "Figma",
      "UI/UX Design",
      "Interface Design",
      "Image Editing",
      "Video Editing",
    ],
    ambientCode: [
      "cubic-bezier(0.22, 1, 0.36, 1)",
      "DESIGN_TOKEN.spacing.rhythm = 8px",
      "autoLayout: { gap: 16, align: 'center' }",
      "COLOR_GRADE // WARM AMBER LUT",
      "timeline.ease('expo.out')",
    ],
    palette: {
      bg: "#0F0803",
      accent: "#FFA94D",
      accentSoft: "#FFF1DF",
      secondary: "#D97706",
      particle: "255, 169, 77",
      fogA: "rgba(234, 88, 12, 0.28)",
      fogB: "rgba(245, 158, 11, 0.18)",
      beamColor: "rgba(255, 179, 71, 0.18)",
    },
  },
  {
    id: 6,
    number: "06",
    slug: "the-intelligence",
    sceneType: "intelligence",
    title: "The Intelligence",
    subtitle: "Collaborating with machines that reason in patterns.",
    locationCode: "SECTOR 06 // NEURAL CHAMBER",
    narrative: [
      {
        text: "The chamber hummed with constellations of connected thought. Millions of weighted pathways pulsed in violet and magenta as questions dissolved into structure, prototypes, and working code.",
      },
      {
        text: "By mastering ",
        highlight: "AI Prompting & AI Workflows",
        after:
          ", he turned artificial intelligence into a force multiplier — accelerating AI-assisted development and shaping bold product concepts.",
      },
    ],
    skills: [
      "AI Prompting",
      "AI-Assisted Development",
      "AI Workflows",
      "AI Product Concepts",
    ],
    ambientCode: [
      "pipeline.chain([retrieve, reason, verify])",
      "SYSTEM_PROMPT -> CONTEXT_LOCKED",
      "model.embed(intent).cosine_similarity()",
      "WORKFLOW // AUTONOMOUS_AGENT_OK",
      "tokens.stream -> LATENCY_OPTIMIZED",
    ],
    palette: {
      bg: "#0B0414",
      accent: "#E879F9",
      accentSoft: "#FCF0FF",
      secondary: "#9333EA",
      particle: "232, 121, 249",
      fogA: "rgba(168, 85, 247, 0.28)",
      fogB: "rgba(217, 70, 239, 0.2)",
      beamColor: "rgba(232, 121, 249, 0.19)",
    },
  },
  {
    id: 7,
    number: "07",
    slug: "the-network",
    sceneType: "network",
    title: "The Network",
    subtitle: "Technology only matters when it reaches people.",
    locationCode: "SECTOR 07 // EXCHANGE OVERLOOK",
    narrative: [
      {
        text: "High above the skyline, golden arcs linked products to real businesses and real conversations. Code alone never ships a vision — trust, positioning, and clarity carry it across the gap.",
      },
      {
        text: "Through ",
        highlight: "Sales, Business Development & Digital Strategy",
        after:
          ", paired with client communication and social media marketing, he learned how great engineering connects with human demand and lasts.",
      },
    ],
    skills: [
      "Sales",
      "Social Media Marketing",
      "Business Development",
      "Client Communication",
      "Digital Strategy",
    ],
    ambientCode: [
      "NODE_LINK // CLIENT -> TRUST_VERIFIED",
      "strategy.align(product, audience)",
      "CAMPAIGN.REACH -> SCALING",
      "VENTURE // VIRTUAL_VALLEY -> LIVE",
      "signal.broadcast('launch')",
    ],
    palette: {
      bg: "#0D0903",
      accent: "#F2C94C",
      accentSoft: "#FFF6D6",
      secondary: "#B4832E",
      particle: "242, 201, 76",
      fogA: "rgba(202, 138, 4, 0.26)",
      fogB: "rgba(180, 131, 46, 0.18)",
      beamColor: "rgba(242, 201, 76, 0.18)",
    },
  },
  {
    id: 8,
    number: "08",
    slug: "the-convergence",
    sceneType: "convergence",
    title: "The Convergence",
    subtitle: "Seven worlds dissolving into one luminous signal.",
    locationCode: "SECTOR 08 // MATRIX CORE",
    narrative: [
      {
        text: "Blue logic, cyan architecture, steel engines, crimson shadows, amber design, violet intelligence, and golden networks — all of it collided on the bridge and settled into a single living frequency.",
      },
      {
        text: "Every discipline reinforced the next until boundaries vanished. What remained was a unified signal: ",
        highlight: "Abhirup Sarkar — Digital HQ",
        after: ".",
      },
    ],
    skills: [
      "Engineering",
      "Web Architecture",
      "Systems",
      "Cybersecurity",
      "UI/UX Design",
      "AI Workflows",
      "Strategy",
    ],
    ambientCode: [
      "CONVERGENCE // 07/07 SPECTRUMS MERGED",
      "FREQ_LOCK -> #00FF88 [MATRIX]",
      "SYSTEM_STATUS: EXPLORE | CREATE | SECURE",
      "abhirup-glich.github.io :: ONLINE",
      "アイウエオ0123456789ABCDEF",
    ],
    palette: {
      bg: "#050807",
      accent: "#00FF88",
      accentSoft: "#A4FFCB",
      secondary: "#00C853",
      particle: "0, 255, 136",
      fogA: "rgba(0, 255, 136, 0.24)",
      fogB: "rgba(0, 200, 83, 0.16)",
      beamColor: "rgba(0, 255, 136, 0.2)",
    },
    isConvergence: true,
  },
];

export const CONVERGENCE_SPECTRUM = [
  "#7CC4FF",
  "#00E5FF",
  "#9D8CFF",
  "#FF4655",
  "#FFA94D",
  "#E879F9",
  "#F2C94C",
  "#00FF88",
];
