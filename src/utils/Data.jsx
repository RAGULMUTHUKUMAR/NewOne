import VPRS from "../assets/images/VPRS.png";
import Foodi from "../assets/images/Foodi.jpeg";
import Grocery from "../assets/images/grocery.png";
import newspaper from "../assets/images/newspaper.png";
import UIUX from "../assets/images/UIUX Design.png";
import UIUX2 from "../assets/images/Group 7.png";
import UIUX3 from "../assets/images/hoops1.png";
import UIUX4 from "../assets/images/products.png";
import UIUX5 from "../assets/images/App2.png";
import LwnsProject from "../assets/images/LWN_ProjectsDashboard.png";
import FinanceApp from "../assets/images/FinanceApp.png";
import BleApp from "../assets/images/BleApp.png";
import { SiGooglesearchconsole } from "react-icons/si";
import { BsFillClipboardDataFill } from "react-icons/bs";
import { LuSmartphoneNfc } from "react-icons/lu";

// ─── ENTERPRISE / PROFESSIONAL PROJECTS ──────────────────────────────────────
// These are your 3 real production projects from ClodPi Labs.
// Add actual screenshots to src/assets/images/ and update the imports below.
// For now they use placeholder colors via the `color` field.

export const EnterpriseProjects = [
  {
    id: "e1",
    title: "LoRaWAN Network Server Web Console",
    shortTitle: "IoT Network Console",
    category: "Enterprise IoT Platform",
    categoryColor: "blue",
    description:
      "Enterprise-scale IoT management platform (ChirpStack-style) used by businesses to manage thousands of long-range field-deployed devices from a single dashboard. Built the entire React.js frontend including device provisioning, gateway monitoring, tenant management, and real-time event logs.",
    tech: [
      "React.js",
      "Tailwind CSS",
      "Golang (.proto)",
      "Docker",
      "REST APIs",
      "Swagger",
    ],
    highlights: [
      "Architected full React.js frontend from scratch",
      "Integrated 10+ Golang microservices via REST & Swagger",
      "Supported 500+ devices across 20+ tenants",
      "Wrote Protocol Buffer (.proto) files for API contracts",
    ],
    github: null, // private repo
    live: null, // internal tool
    image: LwnsProject, // ← add your screenshot here when available
    color: "#1A5276", // fallback card color
    icon: SiGooglesearchconsole,
  },
  {
    id: "e2",
    title: "BLE Data Logger – OTA Firmware Update App",
    shortTitle: "BLE Firmware App",
    category: "React Native • IoT",
    categoryColor: "green",
    description:
      "Production React Native mobile app that replaces laptop-based maintenance tools for field technicians. Enables wireless BLE device configuration and OTA firmware updates — eliminating cables, drivers, and desktop tools for large IoT deployments.",
    tech: [
      "React Native",
      "BLE (react-native-ble-plx)",
      "OTA Firmware",
      "JavaScript",
    ],
    highlights: [
      "Full BLE stack: scan, connect, read/write, RSSI",
      "Chunk-based OTA firmware transfer with auto-recovery",
      "Configurable APN, server URL, sampling interval",
      "Deployed to production for field technicians",
    ],
    github: null, // private repo
    live: null, // internal tool
    color: "#1E8449",
    image: BleApp,
    icon: BsFillClipboardDataFill,
  },
  {
    id: "e3",
    title: "AMR NFC Meter Configuration App",
    shortTitle: "NFC Meter App",
    category: "React Native • NFC • Android",
    categoryColor: "purple",
    description:
      "Android NFC application for Automated Meter Reading (AMR) devices. Enables field technicians to securely read, configure, and export meter data via smartphone — without any specialized hardware tools.",
    tech: [
      "React Native",
      "NFC (NfcV – ISO 15693)",
      "AES Encryption",
      "CRC Validation",
      "Android",
    ],
    highlights: [
      "NfcV block-level parsing with CRC validation",
      "AES encryption for secure write operations",
      "12-month historical data parser with VIF filtering",
      "CSV export with Android file handling",
    ],
    github: null, // private repo
    live: null,
    color: "#6C3483",
    icon: LuSmartphoneNfc,
  },
];

// ─── WEB DEVELOPMENT PROJECTS ────────────────────────────────────────────────

const Data = [
  {
    id: 1,
    Category: "webdesign",
    title: "Finance Management System (SASS Application)",
    description:
      "A comprehensive finance management system built using React.js, Tailwind CSS, Node.js, Express.js, and MongoDB, with Docker deployment support for local development. Features include expense tracking, budgeting tools, financial goal setting, and data visualization dashboards. Designed for both desktop and mobile platforms with a strong focus on clean UI/UX.",
    skills: "React.js / Tailwind CSS",
    url: "https://anveefinance.com",
    Image: FinanceApp,
    git: "Private Repo", // client requested private repo
  },
  {
    id: 2,
    Category: "webdesign",
    title: "VPRS Hoops Academy",
    description:
      "Official sports academy website built with React.js and Tailwind CSS. Designed full UI/UX in Figma, integrated player registration with EmailJS, and ensured pixel-perfect mobile responsiveness.",
    skills: "React.js / Tailwind CSS",
    url: "https://vprs-hoops-main.vercel.app/",
    Image: VPRS,
    git: "https://github.com/RAGULMUTHUKUMAR/VPRS-Hoops-main.git",
  },
  {
    id: 3,
    Category: "webdesign",
    title: "Grocery Store UI",
    description:
      "Responsive grocery store front-end with clean product layout, category navigation, and cart UI. Built with HTML and CSS focusing on clean, user-friendly design.",
    skills: "HTML / CSS",
    url: "https://grocery-2-iota.vercel.app/",
    Image: Grocery,
    git: "https://github.com/RAGULMUTHUKUMAR/grocery.git",
  },
  {
    id: 4,
    Category: "webdesign",
    title: "Newspaper Web Layout",
    description:
      "Clean, editorial-style newspaper layout with semantic HTML structure, responsive columns, and typography hierarchy.",
    skills: "HTML",
    url: "https://ragulmuthukumar.github.io/Newspaper/",
    Image: newspaper,
    git: "https://github.com/RAGULMUTHUKUMAR/Newspaper.git",
  },

  // ── UI/UX ──
  {
    id: 5,
    Category: "uiuxdesign",
    title: "Fashion E-commerce UI",
    description:
      "End-to-end Figma design for a fashion e-commerce platform with product browsing, filtering, cart, and checkout flows.",
    skills: "UI/UX",
    url: "https://www.figma.com/file/2hWD1Ea1xrxqExB25mTOrO/Untitled?type=design&node-id=0%3A1&mode=design&t=0gpRgudR7IvNjUYQ-1",
    Image: UIUX,
    Tools: "Figma",
  },
  {
    id: 6,
    Category: "uiuxdesign",
    title: "Boombox Music App",
    description:
      "Music player app UI concept with playlist management, playback controls, and a dark, immersive aesthetic.",
    skills: "UI/UX",
    url: "https://www.figma.com/proto/qHszqF5Y9txGuGEpGTjLGJ/boombox?page-id=0%3A1&node-id=41-2&starting-point-node-id=41%3A2&mode=design&t=FcDExZ5o6gSsvJBi-1",
    Image: UIUX2,
    Tool: "Figma",
    git: "https://www.figma.com/file/qHszqF5Y9txGuGEpGTjLGJ/boombox?type=design&node-id=0%3A1&mode=design&t=1PxranZffJ1vN9lf-1",
  },
  {
    id: 7,
    Category: "uiuxdesign",
    title: "VPRS Hoops – Figma Design",
    description:
      "Complete Figma design system for VPRS Hoops Academy — including wireframes, high-fidelity screens, component library, and client-approved final designs.",
    skills: "UI/UX",
    url: "https://vprshoopsacademy.org/",
    Image: UIUX3,
    Tools: "Figma",
    git: "https://www.figma.com/file/lyez90hRe5SNLco4LGAzT4/Basket-Ball?type=design&node-id=0%3A1&mode=design&t=6TddXEU66aeJwkhj-1",
  },
  {
    id: 8,
    Category: "uiuxdesign",
    title: "Products Showcase UI",
    description:
      "Product listing UI with visual hierarchy, category tabs, and card-based layout optimized for browsing.",
    skills: "UI/UX",
    url: "https://www.figma.com/proto/usD5whTw6vmq6HrHCsf74a/thee-Thalapathy?page-id=0%3A1&type=design&node-id=22-421&viewport=-181%2C996%2C0.13&t=nTPlv2zvlcsW8xP6-1&scaling=scale-down-width&starting-point-node-id=22%3A421&mode=design",
    Image: UIUX4,
    Tools: "Figma",
    git: "https://www.figma.com/file/usD5whTw6vmq6HrHCsf74a/thee-Thalapathy?type=design&node-id=0%3A1&mode=design&t=Qw3Tj19EDt7jATIX-1",
  },
  {
    id: 9,
    Category: "uiuxdesign",
    title: "E-Books App UI",
    description:
      "Reading app UI with library browsing, book detail pages, and reading mode — designed for a calm, focused reading experience.",
    skills: "UI/UX",
    url: "https://www.figma.com/proto/HJvRrfk7huIfeGCFM7uyE7/E-Books?page-id=0%3A1&type=design&node-id=11-248&viewport=290%2C129%2C0.07&t=yIPQdhD5StviRt9R-1&scaling=scale-down&starting-point-node-id=4%3A21&mode=design",
    Image: UIUX5,
    Tools: "Figma",
    git: "https://www.figma.com/file/HJvRrfk7huIfeGCFM7uyE7/E-Books?type=design&node-id=0%3A1&mode=design&t=kdzTLsVwS8CKaBjl-1",
  },

  // ── MOBILE ──
  {
    id: 10,
    Category: "mobileApp",
    title: "Foodi – Food Delivery App",
    description:
      "Front-end focused React Native food delivery app inspired by Swiggy/Zomato. Features restaurant browsing, menu cards, cart management, and smooth navigation — built to practice mobile UI patterns and state management.",
    skills: "React Native",
    apk: "https://github.com/RAGULMUTHUKUMAR/react-native-food-app/releases/tag/v1.0.0",
    Image: Foodi,
    Tools: "React Native",
    git: "https://github.com/RAGULMUTHUKUMAR/react-native-food-app.git",
  },
];

export default Data;
