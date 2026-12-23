import ResumePDF from "../assets/Resume/RAGUL_M.pdf";
import AWSCert from "../assets/CertificatesPDF/AWS-Certificate.pdf";
import MERNCert from "../assets/CertificatesPDF/MERN-STACK.pdf";
import MobileCert from "../assets/CertificatesPDF/MobileAppDevelopment.pdf";
import Micro1Cert from "../assets/images/micro1-AI-Interview.jpg";

import profileImg from "../assets/images/ragul-profile.png";
import LwnsProject from "../assets/images/LWN_ProjectsDashboard.png";
import BleApp from "../assets/images/BleApp.png";
import VPRS from "../assets/images/VPRS.png";
import Foodi from "../assets/images/Foodi.jpeg";
import Grocery from "../assets/images/grocery.png";
import Newspaper from "../assets/images/newspaper.png";
import UIUXFashion from "../assets/images/UIUX Design.png";
import UIUXBoombox from "../assets/images/Group 7.png";
import UIUXHoops from "../assets/images/hoops1.png";
import UIUXProducts from "../assets/images/products.png";
import UIUXEbooks from "../assets/images/App2.png";

// ─── PROFILE ─────────────────────────────────────────────────────────────────

export const PROFILE = {
  name: "Ragul M",
  initials: "RM",
  roleTitle: "Associate Software Engineer",
  experienceYears: "2.6",
  location: "Bengaluru, Karnataka",
  relocation: "Open to relocate",
  hometown: "Ariyalur, Tamil Nadu",
  email: "ragullugar4@gmail.com",
  phone: "+91 9360787705",
  phoneHref: "tel:+919360787705",
  linkedin: "https://www.linkedin.com/in/ragul2002",
  github: "https://github.com/RAGULMUTHUKUMAR",
  portfolio: "https://ragul-m.onrender.com",
  resume: ResumePDF,
  profileImg,
  availability: "Open to Full-Stack, SDE & React Native roles",
};

// ─── INTERACTIVE ROLE LENSES (HERO) ──────────────────────────────────────────

export const ROLE_LENSES = [
  {
    id: "fullstack",
    label: "Full-Stack",
    headline: "Shipping end-to-end web, API & IoT products.",
    summary:
      "2.6 years of experience architecting React.js frontends, Node.js & Golang microservices, REST/MQTT/WebSocket integrations, and Dockerized CI/CD pipelines across multi-tenant production systems.",
    highlights: [
      "React.js & Vite",
      "Node.js & Express",
      "Golang Services",
      "MongoDB & REST",
    ],
    projectTab: "featured",
  },
  {
    id: "frontend",
    label: "Frontend",
    headline: "Crafting fast, accessible, data-rich web interfaces.",
    summary:
      "Building responsive multi-module dashboards and reusable component systems with React 19, TypeScript, Redux, Tailwind CSS, live WebSocket/MQTT streams, and Jest/RTL test coverage.",
    highlights: [
      "React 19 & Hooks",
      "TypeScript & ES6+",
      "Redux & Tailwind",
      "Jest & RTL",
    ],
    projectTab: "web",
  },
  {
    id: "backend",
    label: "Backend",
    headline: "Designing reliable APIs, payment flows & microservices.",
    summary:
      "Developing RESTful services in Node.js/Express and Golang with Swagger/OpenAPI contracts, JWT RBAC security, Cashfree verify-before-credit payment flows, MQTT messaging, and Docker deployments.",
    highlights: [
      "Golang & Node.js",
      "REST & Swagger",
      "Cashfree & JWT",
      "Docker & AWS",
    ],
    projectTab: "backend",
  },
  {
    id: "mobile",
    label: "React Native",
    headline: "Bridging mobile UX with real BLE & NFC hardware.",
    summary:
      "2+ years shipping production React Native apps that talk directly to field hardware over BLE and NFC (ISO 15693), perform chunked OTA firmware updates, encrypt writes with AES, and export SQLite data.",
    highlights: [
      "React Native CLI",
      "BLE & OTA Updates",
      "NFC (ISO 15693)",
      "SQLite & AES",
    ],
    projectTab: "mobile",
  },
];

// ─── IMPACT METRICS ──────────────────────────────────────────────────────────

export const METRICS = [
  { value: "2.6+", label: "Years Experience", detail: "Web, Mobile & Backend" },
  { value: "100+", label: "Connected Devices", detail: "Across 50+ tenants" },
  { value: "6+", label: "Major Systems", detail: "Production & active builds" },
  { value: "3", label: "Core Domains", detail: "Full-Stack • IoT • Payments" },
];

// ─── SKILLS MATRIX ───────────────────────────────────────────────────────────

export const SKILL_CATEGORIES = [
  { id: "all", label: "All Stack" },
  { id: "frontend", label: "Frontend" },
  { id: "backend", label: "Backend & APIs" },
  { id: "mobile", label: "Mobile & Hardware" },
  { id: "data", label: "Databases" },
  { id: "devops", label: "DevOps & Testing" },
  { id: "design", label: "UI/UX" },
];

export const SKILLS = [
  // Frontend
  { name: "React.js / React 19", category: "frontend", level: "Core" },
  { name: "JavaScript (ES6+)", category: "frontend", level: "Core" },
  { name: "TypeScript", category: "frontend", level: "Working" },
  { name: "Redux / Context API", category: "frontend", level: "Core" },
  { name: "Tailwind CSS", category: "frontend", level: "Core" },
  { name: "Vite", category: "frontend", level: "Core" },
  { name: "HTML5 & CSS3", category: "frontend", level: "Core" },
  { name: "Responsive UI & Highcharts", category: "frontend", level: "Core" },
  // Backend & APIs
  { name: "Node.js & Express.js", category: "backend", level: "Core" },
  { name: "Golang", category: "backend", level: "Working" },
  { name: "RESTful APIs", category: "backend", level: "Core" },
  { name: "Microservices", category: "backend", level: "Working" },
  { name: "Swagger / OpenAPI", category: "backend", level: "Core" },
  { name: "WebSocket & MQTT", category: "backend", level: "Working" },
  { name: "Cashfree Payments", category: "backend", level: "Working" },
  { name: "JWT Auth & RBAC", category: "backend", level: "Core" },
  { name: "Protocol Buffers (.proto)", category: "backend", level: "Working" },
  { name: "Python", category: "backend", level: "Foundational" },
  // Mobile & Hardware
  { name: "React Native (CLI)", category: "mobile", level: "Core" },
  { name: "Bluetooth Low Energy (BLE)", category: "mobile", level: "Core" },
  { name: "NFC (NfcV – ISO 15693)", category: "mobile", level: "Core" },
  { name: "OTA Firmware Updates", category: "mobile", level: "Core" },
  { name: "AES Encryption & CRC", category: "mobile", level: "Working" },
  {
    name: "Android Quick Settings / A11y",
    category: "mobile",
    level: "Working",
  },
  { name: "CSV / Excel Export", category: "mobile", level: "Core" },
  // Databases
  { name: "MongoDB & Mongoose", category: "data", level: "Core" },
  { name: "SQLite (Offline Mobile)", category: "data", level: "Core" },
  { name: "PostgreSQL", category: "data", level: "Working" },
  { name: "SQL Fundamentals", category: "data", level: "Working" },
  // DevOps & Testing
  { name: "Git & GitHub", category: "devops", level: "Core" },
  { name: "GitHub Actions CI/CD", category: "devops", level: "Working" },
  { name: "Docker & Compose", category: "devops", level: "Working" },
  { name: "AWS (IAM, S3)", category: "devops", level: "Working" },
  {
    name: "Jest & React Testing Library",
    category: "devops",
    level: "Working",
  },
  { name: "Go Testing", category: "devops", level: "Foundational" },
  { name: "Nginx & Linux", category: "devops", level: "Working" },
  { name: "AI-Assisted Dev Workflows", category: "devops", level: "Core" },
  // Design
  { name: "Figma", category: "design", level: "Core" },
  { name: "Wireframing & Prototyping", category: "design", level: "Core" },
  { name: "Design Systems", category: "design", level: "Working" },
  { name: "Accessibility Basics", category: "design", level: "Working" },
];

// ─── PROJECTS ────────────────────────────────────────────────────────────────

export const PROJECT_TABS = [
  { id: "featured", label: "Featured" },
  { id: "web", label: "Full-Stack / Web" },
  { id: "mobile", label: "React Native / IoT" },
  { id: "backend", label: "Backend / Payments" },
  { id: "archive", label: "UI/UX & Archive" },
];

export const PROJECTS = [
  // ── TIER 1: FEATURED MAJOR PROJECTS ──
  {
    id: "lorawan-ns",
    title: "LoRaWAN Network Server Web Console",
    subtitle: "Multi-tenant enterprise IoT management platform",
    company: "ClodPi Labs",
    status: "Production",
    statusTone: "emerald",
    featured: true,
    categories: ["featured", "web", "backend"],
    image: LwnsProject,
    imageBlurredBadge: "Internal Production Console",
    previewType: "image",
    accent: "#38bdf8",
    role: "Lead Frontend & API Integration Engineer",
    summary:
      "ChirpStack-style enterprise console enabling businesses to onboard, monitor, and manage 100+ long-range IoT devices and gateways across 50+ tenants from a single real-time dashboard.",
    problem:
      "Operations teams needed a unified, tenant-isolated web interface to manage distributed LoRaWAN devices, gateways, API keys, and live telemetry without wrestling with raw CLI/API tooling.",
    architecture: [
      "React.js + Tailwind CSS SPA with reusable multi-tenant modules",
      "Golang microservices integrated via REST APIs & Swagger/OpenAPI contracts",
      "Live MQTT telemetry feeds for device status, uplink rates & gateway health",
      "Dockerized frontend & service builds with GitHub Actions CI/CD support",
    ],
    highlights: [
      "Architected the React.js web console with modular, responsive dashboards",
      "Managed 100+ field-deployed devices across 50+ isolated tenants",
      "Integrated 10+ Golang microservices and authored .proto API contracts",
      "Built live device status & DataRate analytics visualizations",
    ],
    tech: [
      "React.js",
      "Tailwind CSS",
      "Golang",
      "MQTT",
      "REST APIs",
      "Swagger",
      "Protocol Buffers",
      "Docker",
    ],
    metrics: [
      { label: "Devices", value: "100+" },
      { label: "Tenants", value: "50+" },
      { label: "Services", value: "10+" },
    ],
    github: null,
    live: null,
    privateNote:
      "Private enterprise repo (ClodPi Labs — NDA). Walkthrough available on request.",
  },
  {
    id: "gasconnect",
    title: "GasConnect — Prepaid Gas Meter Recharge",
    subtitle: "Verified-payment-first mobile recharge & BLE credit system",
    company: "ClodPi Labs",
    status: "In Development",
    statusTone: "amber",
    featured: true,
    categories: ["featured", "mobile", "backend"],
    previewType: "gasconnect",
    accent: "#f97316",
    role: "Full-Stack Mobile & Go Payments Engineer",
    summary:
      "End-to-end prepaid gas meter recharge app integrating Cashfree payment checkout with a Golang verification microservice and Bluetooth Low Energy (BLE) meter crediting.",
    problem:
      "Directly crediting offline gas meters after client-side checkout risks fraud or double-crediting. The flow had to guarantee payment integrity before writing credits over BLE.",
    architecture: [
      "React Native mobile flow: BLE meter handshake → tariff fetch → checkout → credit",
      "Golang payment service as single source of truth for tariffs, order creation & verification",
      "Verify-before-credit rule: BLE write executes only after verified server status + valid metadata",
      "Failed/expired orders trigger explicit cancel commands; hardened roadmap for idempotency & webhooks",
    ],
    highlights: [
      "Built complete meter handshake, Cashfree sandbox checkout & result screens",
      "Implemented Go endpoints for order creation, tariff validation & server verification",
      "Designed verify-before-credit safety gate eliminating client-trusted writes",
      "Scoped production hardening: idempotency keys, webhook reconciliation & retries",
    ],
    tech: [
      "React Native",
      "Golang",
      "Cashfree SDK",
      "BLE",
      "REST APIs",
      "Swagger",
      "JSON Validation",
    ],
    metrics: [
      { label: "Safety Rule", value: "Verify-First" },
      { label: "Gateway", value: "Cashfree" },
      { label: "Hardware", value: "BLE" },
    ],
    github: null,
    live: null,
    privateNote:
      "Active internal product build at ClodPi Labs. Architecture details available on request.",
  },
  {
    id: "trackerhub",
    title: "TrackerHub — Positioning Tracking Platform",
    subtitle: "Real-time indoor & outdoor asset location dashboard",
    company: "ClodPi Labs",
    status: "In Development",
    statusTone: "amber",
    featured: true,
    categories: ["featured", "web", "backend"],
    previewType: "trackerhub",
    accent: "#2dd4bf",
    role: "Frontend & Real-Time Integration Engineer",
    summary:
      "Real-time tracking web platform built with React, Vite, and Tailwind CSS that visualizes live indoor and outdoor positions of tracked assets streamed over WebSocket and MQTT.",
    problem:
      "Asset operators required low-latency visibility across both outdoor GPS zones and indoor positioning anchors inside a single reliable web workspace.",
    architecture: [
      "React + Vite + Tailwind CSS SPA optimized for fast real-time updates",
      "Dual real-time ingestion via WebSocket and MQTT backed by Golang services",
      "Unit & component test suite written with Jest and React Testing Library",
      "Built and refactored iteratively using AI-assisted engineering workflows",
    ],
    highlights: [
      "Developing live indoor & outdoor asset tracking views and status feeds",
      "Connected React UI to Golang backend services over WebSocket & MQTT",
      "Added automated tests with Jest and React Testing Library for core flows",
      "Used AI-assisted workflows to accelerate scaffolding, refactors & test writing",
    ],
    tech: [
      "React.js",
      "Vite",
      "Tailwind CSS",
      "Golang",
      "WebSocket",
      "MQTT",
      "Jest",
      "React Testing Library",
    ],
    metrics: [
      { label: "Transport", value: "WS + MQTT" },
      { label: "Coverage", value: "Indoor/Outdoor" },
      { label: "Testing", value: "Jest + RTL" },
    ],
    github: null,
    live: null,
    privateNote: "Active internal product build at ClodPi Labs.",
  },
  {
    id: "finance-management",
    title: "Finance Management System",
    subtitle: "Full-stack small-loan & installment collection platform",
    company: "Client / SaaS Project",
    status: "Full-Stack",
    statusTone: "sky",
    featured: true,
    categories: ["featured", "web", "backend"],
    previewType: "finance",
    accent: "#10b981",
    role: "Full-Stack Developer",
    summary:
      "Production-ready web application for small-loan businesses to manage customers, daily/weekly loan schedules, installment collections, overdue queues, and PDF reporting with strict JWT role-based access.",
    problem:
      "Small-loan operators relied on manual ledgers, making installment tracking, partial/bulk payment allocation, and overdue visibility error-prone and slow.",
    architecture: [
      "Frontend: React 19, Vite 7, React Router 6, Tailwind CSS 4, Highcharts analytics",
      "Backend: Node.js 20, Express 5, MongoDB/Mongoose 9, JWT RBAC (SuperAdmin/Admin)",
      "API Docs & Reports: Swagger UI at /api-docs + automated PDF schedule exports",
      "Deployment: Docker Compose (dev/prod) behind Nginx reverse proxy",
    ],
    highlights: [
      "Implemented SuperAdmin bootstrap, RBAC guards, user management & password reset",
      "Built WEEKLY & DAILY installment schedule engine with single & bulk payment allocation",
      "Created field-ready dashboard collections queue & Highcharts portfolio analytics",
      "Added PDF exports for customer lists & loan schedules plus Swagger API docs",
    ],
    tech: [
      "React 19",
      "Vite 7",
      "Tailwind 4",
      "Highcharts",
      "Node.js",
      "Express 5",
      "MongoDB",
      "JWT",
      "Docker",
      "Nginx",
    ],
    metrics: [
      { label: "Schedules", value: "Daily/Weekly" },
      { label: "Auth", value: "JWT RBAC" },
      { label: "API Docs", value: "Swagger" },
    ],
    github: null,
    live: "https://anveefinance.com",
    privateNote:
      "Client requested private repository. UI preview shown with synthetic demo data for customer privacy.",
  },
  {
    id: "ble-logger",
    title: "BLE Data Logger — OTA Firmware App",
    subtitle: "Wireless field provisioning & chunked firmware updater",
    company: "ClodPi Labs",
    status: "Production",
    statusTone: "emerald",
    featured: true,
    categories: ["featured", "mobile"],
    image: BleApp,
    previewType: "image",
    accent: "#3b82f6",
    role: "React Native & BLE Engineer",
    summary:
      "Production React Native app replacing laptop-based maintenance tools for field technicians — delivering wireless BLE configuration, offline SQLite logging, CSV/Excel exports, and chunked OTA firmware updates.",
    problem:
      "Field engineers previously needed laptops, USB cables, and proprietary drivers just to reconfigure remote loggers or push firmware updates.",
    architecture: [
      "Full BLE stack: scan, RSSI signal indicator, connect, read/write characteristics",
      "Chunk-based .bin OTA firmware transfer with sector tracking & auto-recovery",
      "Offline-first SQLite database persisting serial numbers, battery voltage & readings",
      "One-tap CSV and Excel export for sharing field logs",
    ],
    highlights: [
      "Eliminated laptop/cable workflows for production IoT field maintenance",
      "Configurable APN, server address, port, and send interval directly over BLE",
      "Clear error handling and progress feedback for interrupted BLE transfers",
      "Persisted historical readings in SQLite with CSV/Excel export",
    ],
    tech: [
      "React Native",
      "BLE (ble-plx)",
      "OTA Firmware",
      "SQLite",
      "CSV/Excel Export",
      "JavaScript",
      "Jest",
    ],
    metrics: [
      { label: "Updates", value: "Chunked OTA" },
      { label: "Storage", value: "SQLite" },
      { label: "Export", value: "CSV / Excel" },
    ],
    github: null,
    live: null,
    privateNote: "Private enterprise repo (ClodPi Labs — NDA).",
  },
  {
    id: "amr-nfc",
    title: "AMR NFC Meter Configuration App",
    subtitle: "Contactless ISO 15693 meter reading & AES-encrypted writes",
    company: "ClodPi Labs",
    status: "Production",
    statusTone: "emerald",
    featured: true,
    categories: ["featured", "mobile"],
    previewType: "nfc",
    accent: "#a855f7",
    role: "React Native & NFC Engineer",
    summary:
      "Android NFC application for Automated Meter Reading (AMR) devices enabling technicians to securely tap, decrypt, inspect, configure, and export 12-month historical utility meter records.",
    problem:
      "Meter reading and configuration required specialized handheld readers and carried security risks if contactless write payloads weren't encrypted and validated.",
    architecture: [
      "Low-level NfcV (ISO 15693) block read/write engine with CRC validation",
      "AES encryption securing contactless configuration write operations",
      "Redux state management handling async hardware sessions & retry states",
      "SQLite persistence with 12-month historical VIF parsing + CSV/Excel export",
    ],
    highlights: [
      "Implemented ISO 15693 NfcV block-level parsing and CRC integrity checks",
      "Protected write operations with AES encryption for tamper-resistant updates",
      "Built 12-month historical meter data parser with VIF filtering",
      "Stored serial/battery telemetry in SQLite with Android CSV/Excel export",
    ],
    tech: [
      "React Native",
      "Redux",
      "NFC (ISO 15693)",
      "AES Encryption",
      "CRC Validation",
      "SQLite",
      "Android",
    ],
    metrics: [
      { label: "Standard", value: "ISO 15693" },
      { label: "Security", value: "AES + CRC" },
      { label: "History", value: "12 Months" },
    ],
    github: null,
    live: null,
    privateNote: "Private enterprise repo (ClodPi Labs — NDA).",
  },

  // ── TIER 2: ADDITIONAL ENGINEERING PROJECTS ──
  {
    id: "oms-receiver",
    title: "OMS Receiver Mobile App",
    subtitle: "BLE companion tool for OMS receiver hardware",
    company: "ClodPi Labs",
    status: "Production",
    statusTone: "emerald",
    featured: false,
    categories: ["mobile"],
    previewType: "oms",
    accent: "#6366f1",
    role: "React Native Developer",
    summary:
      "Lightweight React Native BLE application built to discover, pair with, and stream real-time telemetry from OMS receiver hardware during physical device validation and field testing.",
    problem:
      "Hardware engineers needed a quick mobile companion to inspect live receiver payloads without attaching serial debuggers.",
    architecture: [
      "React Native BLE discovery, connection state machine & live payload viewer",
      "Field-tested directly against physical OMS receiver units",
      "Connection drop recovery and diagnostic status prompts",
    ],
    highlights: [
      "Built end-to-end BLE connect & live data inspection flows",
      "Tested with physical devices and resolved real-world connection issues",
    ],
    tech: ["React Native", "BLE", "JavaScript", "Android"],
    metrics: [
      { label: "Mode", value: "BLE Live" },
      { label: "Testing", value: "Physical HW" },
    ],
    github: null,
    live: null,
    privateNote: "Internal hardware companion app at ClodPi Labs.",
  },
  {
    id: "quick-control",
    title: "Quick Control — Android Utility",
    subtitle: "Media volume & Quick Settings tile companion app",
    company: "Personal Open-Source",
    status: "Personal",
    statusTone: "violet",
    featured: false,
    categories: ["mobile"],
    previewType: "quickcontrol",
    accent: "#ec4899",
    role: "React Native & Android Developer",
    summary:
      "Practical React Native + TypeScript Android app for adjusting media volume when physical buttons fail, featuring native Android Quick Settings tiles and an Accessibility Service–powered Restart tile.",
    problem:
      "Phones with broken hardware volume/power buttons make routine media volume adjustment and device restarts frustrating without root access.",
    architecture: [
      "React Native + TypeScript UI with slider and +/- media volume controls",
      "Native Android Quick Settings tile triggering system media-volume UI",
      "Accessibility Service Restart tile opening system power menu safely (no root)",
      "Automated release workflow with GitHub Actions & Makefile shortcuts",
    ],
    highlights: [
      "Built native Android Quick Settings tiles bridging into React Native",
      "Handled Android platform limitations transparently via Accessibility Service",
      "Added ESLint, Jest setup, and automated GitHub release workflow",
    ],
    tech: [
      "React Native",
      "TypeScript",
      "Android Native",
      "Quick Settings",
      "Accessibility API",
      "GitHub Actions",
    ],
    metrics: [
      { label: "Lang", value: "TypeScript" },
      { label: "OS API", value: "Android Tiles" },
    ],
    github: null,
    live: null,
    privateNote: "Local project built in React Native CLI + TypeScript.",
  },
  {
    id: "vprs-hoops",
    title: "VPRS Hoops Academy",
    subtitle: "Official responsive sports academy website",
    company: "VPRS Solutions",
    status: "Live",
    statusTone: "emerald",
    featured: false,
    categories: ["web"],
    image: VPRS,
    previewType: "image",
    accent: "#f97316",
    role: "UI/UX Designer & Frontend Developer",
    summary:
      "Official academy website designed end-to-end in Figma and built with React.js and Tailwind CSS, featuring program showcases, EmailJS player registration, and mobile-first responsiveness.",
    problem:
      "The academy needed a trustworthy, modern web presence where parents and players could explore programs and register seamlessly from mobile.",
    architecture: [
      "Full Figma design system & responsive layouts",
      "React.js + Tailwind CSS SPA hosted on Vercel",
      "EmailJS-powered player registration workflow",
    ],
    highlights: [
      "Delivered concept-to-deployment from Figma wireframes to live React app",
      "Integrated online player registration flow with EmailJS",
      "Optimized layout and typography for mobile-first visitors",
    ],
    tech: ["React.js", "Tailwind CSS", "Figma", "EmailJS"],
    metrics: [
      { label: "Flow", value: "Figma → React" },
      { label: "Hosting", value: "Vercel" },
    ],
    github: "https://github.com/RAGULMUTHUKUMAR/VPRS-Hoops-main.git",
    live: "https://vprs-hoops-main.vercel.app/",
  },
  {
    id: "foodi-app",
    title: "Foodi — Food Delivery App",
    subtitle: "React Native consumer mobile ordering UI",
    company: "Personal Project",
    status: "Release APK",
    statusTone: "sky",
    featured: false,
    categories: ["mobile"],
    image: Foodi,
    previewType: "image",
    accent: "#f59e0b",
    role: "React Native Developer",
    summary:
      "Consumer food delivery app inspired by Swiggy/Zomato featuring restaurant discovery, menu cards, cart state management, and smooth navigation — shipped as a downloadable Android APK.",
    problem:
      "Built to sharpen production mobile UI patterns, navigation stacks, and reusable cart state management in React Native.",
    architecture: [
      "React Native component hierarchy with multi-screen navigation",
      "Interactive cart & menu state management",
      "Packaged Android v1.0.0 APK published via GitHub Releases",
    ],
    highlights: [
      "Designed restaurant browsing, menu detail & cart management screens",
      "Published installable Android APK on GitHub Releases",
    ],
    tech: ["React Native", "JavaScript", "Mobile UI"],
    metrics: [{ label: "Build", value: "v1.0.0 APK" }],
    github: "https://github.com/RAGULMUTHUKUMAR/react-native-food-app.git",
    apk: "https://github.com/RAGULMUTHUKUMAR/react-native-food-app/releases/tag/v1.0.0",
    live: null,
  },

  // ── TIER 3: UI/UX & EARLY WEB ARCHIVE ──
  {
    id: "uiux-vprs",
    title: "VPRS Hoops — Figma Design System",
    subtitle: "Wireframes, high-fidelity UI & component library",
    company: "VPRS Solutions",
    status: "UI/UX",
    statusTone: "violet",
    featured: false,
    categories: ["archive"],
    image: UIUXHoops,
    previewType: "image",
    accent: "#f97316",
    role: "UI/UX Designer",
    summary:
      "Complete Figma design system for VPRS Hoops Academy covering wireframes, high-fidelity screens, and reusable components.",
    tech: ["Figma", "Design System", "Prototyping"],
    github:
      "https://www.figma.com/file/lyez90hRe5SNLco4LGAzT4/Basket-Ball?type=design&node-id=0%3A1&mode=design&t=6TddXEU66aeJwkhj-1",
    live: "https://vprshoopsacademy.org/",
    linkLabel: "Live Site",
  },
  {
    id: "uiux-boombox",
    title: "Boombox Music App UI",
    subtitle: "Dark immersive music player prototype",
    company: "Figma Concept",
    status: "UI/UX",
    statusTone: "violet",
    featured: false,
    categories: ["archive"],
    image: UIUXBoombox,
    previewType: "image",
    accent: "#a855f7",
    role: "UI/UX Designer",
    summary:
      "Music streaming concept featuring playlist curation, playback controls, and a dark visual hierarchy.",
    tech: ["Figma", "Mobile UI", "Prototype"],
    github:
      "https://www.figma.com/file/qHszqF5Y9txGuGEpGTjLGJ/boombox?type=design&node-id=0%3A1&mode=design&t=1PxranZffJ1vN9lf-1",
    live: "https://www.figma.com/proto/qHszqF5Y9txGuGEpGTjLGJ/boombox?page-id=0%3A1&node-id=41-2&starting-point-node-id=41%3A2&mode=design&t=FcDExZ5o6gSsvJBi-1",
    linkLabel: "Prototype",
  },
  {
    id: "uiux-fashion",
    title: "Fashion E-Commerce UI",
    subtitle: "End-to-end shopping & checkout flow",
    company: "Figma Concept",
    status: "UI/UX",
    statusTone: "violet",
    featured: false,
    categories: ["archive"],
    image: UIUXFashion,
    previewType: "image",
    accent: "#ec4899",
    role: "UI/UX Designer",
    summary:
      "Figma storefront flow spanning browsing, filtering, cart management, and checkout screens.",
    tech: ["Figma", "E-Commerce UX"],
    live: "https://www.figma.com/file/2hWD1Ea1xrxqExB25mTOrO/Untitled?type=design&node-id=0%3A1&mode=design&t=0gpRgudR7IvNjUYQ-1",
    linkLabel: "Design File",
  },
  {
    id: "uiux-ebooks",
    title: "E-Books Reader App UI",
    subtitle: "Calm reading experience prototype",
    company: "Figma Concept",
    status: "UI/UX",
    statusTone: "violet",
    featured: false,
    categories: ["archive"],
    image: UIUXEbooks,
    previewType: "image",
    accent: "#38bdf8",
    role: "UI/UX Designer",
    summary:
      "Library browsing, book detail views, and distraction-free reader screens crafted in Figma.",
    tech: ["Figma", "Mobile UX"],
    github:
      "https://www.figma.com/file/HJvRrfk7huIfeGCFM7uyE7/E-Books?type=design&node-id=0%3A1&mode=design&t=kdzTLsVwS8CKaBjl-1",
    live: "https://www.figma.com/proto/HJvRrfk7huIfeGCFM7uyE7/E-Books?page-id=0%3A1&type=design&node-id=11-248&viewport=290%2C129%2C0.07&t=yIPQdhD5StviRt9R-1&scaling=scale-down&starting-point-node-id=4%3A21&mode=design",
    linkLabel: "Prototype",
  },
  {
    id: "uiux-products",
    title: "Products Showcase UI",
    subtitle: "Card-based catalog concept",
    company: "Figma Concept",
    status: "UI/UX",
    statusTone: "violet",
    featured: false,
    categories: ["archive"],
    image: UIUXProducts,
    previewType: "image",
    accent: "#f59e0b",
    role: "UI/UX Designer",
    summary:
      "Category-tabbed product listing prototype focused on visual clarity and fast scanning.",
    tech: ["Figma", "UI Design"],
    github:
      "https://www.figma.com/file/usD5whTw6vmq6HrHCsf74a/thee-Thalapathy?type=design&node-id=0%3A1&mode=design&t=Qw3Tj19EDt7jATIX-1",
    live: "https://www.figma.com/proto/usD5whTw6vmq6HrHCsf74a/thee-Thalapathy?page-id=0%3A1&type=design&node-id=22-421&viewport=-181%2C996%2C0.13&t=nTPlv2zvlcsW8xP6-1&scaling=scale-down-width&starting-point-node-id=22%3A421&mode=design",
    linkLabel: "Prototype",
  },
  {
    id: "grocery-ui",
    title: "Grocery Store Frontend",
    subtitle: "Responsive HTML & CSS storefront",
    company: "Early Web",
    status: "Archive",
    statusTone: "slate",
    featured: false,
    categories: ["archive"],
    image: Grocery,
    previewType: "image",
    accent: "#10b981",
    role: "Web Developer",
    summary:
      "Clean responsive grocery product grid, category navigation, and cart UI built with vanilla HTML & CSS.",
    tech: ["HTML5", "CSS3", "Responsive UI"],
    github: "https://github.com/RAGULMUTHUKUMAR/grocery.git",
    live: "https://grocery-2-iota.vercel.app/",
  },
  {
    id: "newspaper-layout",
    title: "Editorial Newspaper Layout",
    subtitle: "Multi-column semantic HTML layout",
    company: "Early Web",
    status: "Archive",
    statusTone: "slate",
    featured: false,
    categories: ["archive"],
    image: Newspaper,
    previewType: "image",
    accent: "#94a3b8",
    role: "Web Developer",
    summary:
      "Semantic HTML editorial layout demonstrating grid typography and classic column hierarchy.",
    tech: ["HTML5", "CSS3"],
    github: "https://github.com/RAGULMUTHUKUMAR/Newspaper.git",
    live: "https://ragulmuthukumar.github.io/Newspaper/",
  },
];

// ─── EXPERIENCE ──────────────────────────────────────────────────────────────

export const EXPERIENCES = [
  {
    id: "clodpi-ase",
    company: "ClodPi Labs",
    role: "Associate Software Engineer (Full Stack)",
    period: "Sep 2024 – Present",
    duration: "Full-time · Promoted in 3 mos",
    location: "Bengaluru, Karnataka · On-site",
    type: "Full-time",
    highlights: [
      "Build and maintain production React.js multi-module dashboards managing 100+ IoT devices across 50+ tenants.",
      "Develop full-stack features connecting React frontends with Node.js and Golang microservices, REST APIs, Swagger/OpenAPI, WebSocket, and MQTT streams.",
      "Build React Native mobile apps integrating Bluetooth Low Energy (BLE), NFC (ISO 15693), chunked OTA firmware updates, AES encryption, and offline SQLite storage with CSV/Excel export.",
      "Develop Cashfree payment checkout and Golang order verification flows using a verify-before-credit architecture.",
      "Write unit and component tests with Jest and React Testing Library; support Docker builds and GitHub Actions CI/CD (including automated Android release builds).",
      "Collaborate with designers, backend, hardware, and product engineers in Agile/Scrum sprints; leverage AI-assisted workflows for refactoring and testing.",
    ],
    skills: [
      "React.js",
      "TypeScript",
      "Redux",
      "React Native",
      "Golang",
      "Node.js",
      "REST / MQTT / WS",
      "BLE & NFC",
      "SQLite",
      "Jest / RTL",
      "Docker",
      "GitHub Actions",
    ],
  },
  {
    id: "clodpi-intern",
    company: "ClodPi Labs",
    role: "Trainee Engineer (Internship)",
    period: "Jul 2024 – Sep 2024",
    duration: "3 mos · Converted to FTE",
    location: "Bengaluru, Karnataka · On-site",
    type: "Internship",
    highlights: [
      "Contributed to production React.js web interfaces and React Native mobile screens with REST API integrations.",
      "Ramped quickly on BLE/IoT hardware workflows and Swagger-documented microservices, earning full-time conversion within 3 months.",
    ],
    skills: ["React.js", "React Native", "JavaScript", "REST APIs", "Git"],
  },
  {
    id: "vprs",
    company: "VPRS Solutions",
    role: "UI/UX Designer & Web Developer",
    period: "Feb 2024 – Jun 2024",
    duration: "5 mos",
    location: "Pudukkottai, Tamil Nadu · On-site",
    type: "Full-time",
    highlights: [
      "Designed wireframes, high-fidelity prototypes, and responsive design systems in Figma with usability testing.",
      "Implemented responsive frontends using HTML5, CSS3, JavaScript, and React.js — delivering the VPRS Hoops Sports Academy website from concept to launch.",
    ],
    skills: [
      "Figma",
      "UI/UX",
      "HTML5",
      "CSS3",
      "JavaScript",
      "React.js",
      "Prototyping",
    ],
  },
  {
    id: "emc",
    company: "Error Makes Clever Academy",
    role: "MERN Stack Web Development Trainee",
    period: "Jul 2023 – Oct 2023",
    duration: "4 mos",
    location: "Tamil Nadu · On-site",
    type: "Training",
    highlights: [
      "Built full-stack applications using MongoDB, Express.js, React.js, and Node.js with authentication and REST APIs.",
      "Practiced deployment workflows and clean component-driven architecture.",
    ],
    skills: ["MongoDB", "Express.js", "React.js", "Node.js", "REST APIs"],
  },
  {
    id: "freelance",
    company: "Independent",
    role: "Freelance Web Developer",
    period: "May 2023 – Jul 2023",
    duration: "3 mos",
    location: "Remote",
    type: "Part-time",
    highlights: [
      "Designed and delivered responsive, client-ready websites using HTML5, CSS3, and Tailwind CSS.",
    ],
    skills: ["HTML5", "CSS3", "Tailwind CSS", "Responsive Design"],
  },
];

// ─── EDUCATION ───────────────────────────────────────────────────────────────

export const EDUCATION = [
  {
    degree: "B.E. Electronics & Communication Engineering",
    institution: "University College of Engineering, Tindivanam",
    period: "2019 – 2023",
    score: "CGPA: 7.52 / 10",
    note: "Embedded Systems workshop at IIT Research Park, Chennai • TCS NQT: 75.34%",
  },
  {
    degree: "Higher Secondary Certificate (HSC)",
    institution: "Raja Vignesh Hr. Sec. School, Melamathur",
    period: "2018 – 2019",
    score: "63.16%",
    note: "Biology & Mathematics stream",
  },
  {
    degree: "Secondary School Leaving Certificate (SSLC)",
    institution: "St. Philominal Hr. Sec. School, Kulumur",
    period: "2016 – 2017",
    score: "83.6%",
    note: null,
  },
];

// ─── CERTIFICATIONS ──────────────────────────────────────────────────────────

export const CERTIFICATIONS = [
  {
    id: "micro1-ai",
    title: "micro1 Certified — AI Interview",
    issuer: "micro1",
    date: "Jun 2026",
    description:
      "Awarded for outstanding performance in micro1's technical AI Interview assessment, validating full-stack engineering and problem-solving readiness.",
    file: Micro1Cert,
    previewImg: Micro1Cert,
    actionLabel: "View Certificate",
    tag: "Technical Verified",
  },
  {
    id: "mern",
    title: "MERN Stack Web Development",
    issuer: "Error Makes Clever Academy",
    date: "Jul – Oct 2023",
    description:
      "Hands-on certification covering MongoDB, Express.js, React.js, Node.js, REST API architecture, authentication, and full-stack deployment.",
    file: MERNCert,
    actionLabel: "View PDF",
    tag: "Full-Stack",
  },
  {
    id: "aws",
    title: "Mastering AWS Serverless",
    issuer: "Udemy",
    date: "Mar 2025",
    description:
      "Course certification covering AWS cloud fundamentals, serverless architecture patterns, S3, IAM access control, and scalable deployment concepts.",
    file: AWSCert,
    actionLabel: "View PDF",
    tag: "Cloud & AWS",
  },
  {
    id: "mobile",
    title: "Mobile App Development Fundamentals",
    issuer: "Simplilearn",
    date: "2024",
    description:
      "Foundational certification on mobile application lifecycle, cross-platform UI patterns, state management, and deployment best practices.",
    file: MobileCert,
    actionLabel: "View PDF",
    tag: "Mobile",
  },
];
