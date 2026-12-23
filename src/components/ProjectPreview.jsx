import React from "react";
import { motion } from "framer-motion";
import {
  FiShield,
  FiBluetooth,
  FiCheckCircle,
  FiMapPin,
  FiRadio,
  FiVolume2,
  FiPower,
  FiLock,
  FiBarChart2,
  FiCreditCard,
  FiCpu,
} from "react-icons/fi";
import { LuSmartphoneNfc } from "react-icons/lu";

const GasConnectVisual = () => (
  <div className="relative w-full h-full bg-gradient-to-br from-slate-900 via-[#151821] to-orange-950/70 p-5 flex flex-col justify-between overflow-hidden">
    <div className="absolute -right-8 -top-8 w-36 h-36 rounded-full bg-orange-500/20 blur-2xl" />
    <div className="flex items-center justify-start gap-2 text-[11px] font-mono-tech text-orange-300/90 pr-28">
      <span className="flex items-center gap-1.5">
        <span className="w-1.5 h-1.5 rounded-full bg-orange-400 animate-pulse" />
        VERIFY-BEFORE-CREDIT FLOW
      </span>
    </div>

    <div className="grid grid-cols-3 gap-2.5 my-auto relative z-10">
      {[
        {
          icon: FiBluetooth,
          label: "1. Handshake",
          sub: "Meter + Tariff",
          tone: "text-sky-300 border-sky-400/30 bg-sky-500/10",
        },
        {
          icon: FiCreditCard,
          label: "2. Cashfree",
          sub: "Order Verified",
          tone: "text-orange-300 border-orange-400/30 bg-orange-500/10",
        },
        {
          icon: FiShield,
          label: "3. Credit",
          sub: "BLE Signed Write",
          tone: "text-emerald-300 border-emerald-400/30 bg-emerald-500/10",
        },
      ].map((step, i) => {
        const Icon = step.icon;
        return (
          <motion.div
            key={step.label}
            initial={{ opacity: 0.7, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.12 }}
            className={`rounded-xl border p-2.5 flex flex-col items-center text-center gap-1 ${step.tone}`}
          >
            <Icon className="w-4 h-4" />
            <span className="text-[11px] font-semibold text-white leading-tight">
              {step.label}
            </span>
            <span className="text-[9px] text-slate-300/80 leading-tight">
              {step.sub}
            </span>
          </motion.div>
        );
      })}
    </div>

    <div className="flex items-center justify-between text-[10px] font-mono-tech text-slate-400 border-t border-white/10 pt-2.5">
      <span>POST /orders/verify → OK</span>
      <span className="text-emerald-400 flex items-center gap-1">
        <FiCheckCircle className="w-3 h-3" /> Safe Credit Gate
      </span>
    </div>
  </div>
);

const TrackerHubVisual = () => (
  <div className="relative w-full h-full bg-gradient-to-br from-slate-900 via-[#0d1920] to-teal-950/70 p-5 flex flex-col justify-between overflow-hidden">
    <div
      className="absolute inset-0 opacity-25"
      style={{
        backgroundImage:
          "linear-gradient(to right, rgba(45,212,191,0.2) 1px, transparent 1px), linear-gradient(to bottom, rgba(45,212,191,0.2) 1px, transparent 1px)",
        backgroundSize: "24px 24px",
      }}
    />
    <div className="flex items-center justify-start gap-2 relative z-10 text-[11px] font-mono-tech text-teal-300 pr-28">
      <span className="flex items-center gap-1.5">
        <FiRadio className="w-3.5 h-3.5 animate-pulse" />
        LIVE STREAM · WS + MQTT
      </span>
    </div>

    {/* Synthetic positioning pins */}
    <div className="relative flex-1 my-2 z-10">
      <div className="absolute left-[18%] top-[28%] w-24 h-24 rounded-full border border-teal-400/25 animate-ping [animation-duration:3.5s]" />
      <div className="absolute left-[22%] top-[36%] flex items-center gap-1 bg-slate-900/90 border border-teal-400/40 rounded-full px-2 py-1 text-[10px] text-teal-200 shadow">
        <FiMapPin className="w-3 h-3 text-teal-400" /> Zone A · Asset 04
      </div>
      <div className="absolute right-[10%] bottom-[22%] flex items-center gap-1 bg-slate-900/90 border border-sky-400/40 rounded-full px-2 py-1 text-[10px] text-sky-200 shadow">
        <FiMapPin className="w-3 h-3 text-sky-400" /> Outdoor · GPS Live
      </div>
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none"
        viewBox="0 0 300 100"
        preserveAspectRatio="none"
      >
        <path
          d="M 75 42 Q 150 15 225 70"
          fill="none"
          stroke="rgba(45,212,191,0.45)"
          strokeWidth="1.5"
          strokeDasharray="4 4"
        />
      </svg>
    </div>

    <div className="relative z-10 flex items-center justify-between text-[10px] font-mono-tech text-slate-400 border-t border-white/10 pt-2.5">
      <span>React · Vite · Golang</span>
      <span className="text-teal-300">Jest + RTL Verified</span>
    </div>
  </div>
);

const FinanceVisual = () => (
  <div className="relative w-full h-full bg-gradient-to-br from-slate-900 via-[#0f1722] to-emerald-950/70 p-5 flex flex-col justify-between overflow-hidden">
    <div className="absolute -left-8 -bottom-8 w-36 h-36 rounded-full bg-emerald-500/15 blur-2xl" />
    <div className="flex items-center justify-start gap-2 text-[11px] font-mono-tech text-emerald-300 relative z-10 pr-24">
      <span className="flex items-center gap-1.5">
        <FiBarChart2 className="w-3.5 h-3.5" />
        DEMO PREVIEW · SYNTHETIC DATA
      </span>
    </div>

    <div className="grid grid-cols-3 gap-2 my-3 relative z-10">
      {[
        { label: "Active Loans", val: "48" },
        { label: "Due Today", val: "12" },
        { label: "Collected", val: "94%" },
      ].map((kpi) => (
        <div
          key={kpi.label}
          className="rounded-xl bg-white/5 border border-white/10 px-2.5 py-2"
        >
          <div className="text-[9px] text-slate-400 uppercase tracking-wide">
            {kpi.label}
          </div>
          <div className="text-sm font-bold text-white font-display mt-0.5">
            {kpi.val}
          </div>
        </div>
      ))}
    </div>

    {/* Stylized collection bar chart */}
    <div className="flex items-end gap-1.5 h-12 px-1 relative z-10">
      {[38, 62, 54, 78, 68, 92, 84, 96, 72, 88].map((h, i) => (
        <div
          key={i}
          className="flex-1 rounded-t bg-gradient-to-t from-emerald-600/80 to-emerald-300/90"
          style={{ height: `${h}%` }}
        />
      ))}
    </div>

    <div className="relative z-10 flex items-center justify-between text-[10px] font-mono-tech text-slate-400 border-t border-white/10 pt-2">
      <span>Express 5 · Mongoose 9</span>
      <span className="text-emerald-300">Swagger + PDF + Docker</span>
    </div>
  </div>
);

const NfcVisual = () => (
  <div className="relative w-full h-full bg-gradient-to-br from-slate-900 via-[#171225] to-purple-950/75 p-5 flex flex-col justify-between overflow-hidden">
    <div className="flex items-center justify-start gap-2 text-[11px] font-mono-tech text-purple-300 relative z-10 pr-24">
      <span>NFCV · ISO 15693</span>
      <span className="px-2 py-0.5 rounded bg-purple-500/20 border border-purple-400/30 text-purple-200 text-[10px]">
        AES + CRC
      </span>
    </div>

    <div className="flex items-center justify-center gap-4 my-auto relative z-10">
      <div className="relative">
        <div className="absolute inset-0 rounded-2xl bg-purple-500/30 blur-xl animate-pulse" />
        <div className="relative w-14 h-14 rounded-2xl bg-purple-500/20 border border-purple-400/40 flex items-center justify-center">
          <LuSmartphoneNfc className="w-7 h-7 text-purple-200" />
        </div>
      </div>
      <div className="space-y-1.5 font-mono-tech text-[10px]">
        <div className="px-2.5 py-1 rounded bg-white/5 border border-white/10 text-purple-200">
          BLK_04 → 4A 9F 1C E2 ✓
        </div>
        <div className="px-2.5 py-1 rounded bg-white/5 border border-white/10 text-emerald-300">
          CRC-16 VALIDATED
        </div>
        <div className="px-2.5 py-1 rounded bg-white/5 border border-white/10 text-slate-300">
          12M History → SQLite
        </div>
      </div>
    </div>

    <div className="relative z-10 flex items-center justify-between text-[10px] font-mono-tech text-slate-400 border-t border-white/10 pt-2.5">
      <span>React Native · Redux</span>
      <span className="text-purple-300">CSV / Excel Export</span>
    </div>
  </div>
);

const OmsVisual = () => (
  <div className="relative w-full h-full bg-gradient-to-br from-slate-900 via-[#121629] to-indigo-950/75 p-5 flex flex-col justify-between overflow-hidden">
    <div className="flex items-center justify-start gap-2 text-[11px] font-mono-tech text-indigo-300 pr-24">
      <span className="flex items-center gap-1.5">
        <FiBluetooth className="w-3.5 h-3.5" /> OMS RECEIVER
      </span>
    </div>
    <div className="my-auto flex items-center justify-center gap-3">
      <div className="w-12 h-12 rounded-xl bg-indigo-500/20 border border-indigo-400/35 flex items-center justify-center">
        <FiCpu className="w-6 h-6 text-indigo-200" />
      </div>
      <div className="space-y-1 font-mono-tech text-[10px] text-slate-300">
        <div>
          RSSI: <span className="text-emerald-400">-64 dBm</span>
        </div>
        <div>
          Link: <span className="text-indigo-300">Connected</span>
        </div>
        <div>
          Stream: <span className="text-sky-300">Active Packets</span>
        </div>
      </div>
    </div>
    <div className="text-[10px] font-mono-tech text-slate-400 border-t border-white/10 pt-2 flex justify-between">
      <span>React Native · BLE</span>
      <span>Physical HW Tested</span>
    </div>
  </div>
);

const QuickControlVisual = () => (
  <div className="relative w-full h-full bg-gradient-to-br from-slate-900 via-[#1f1220] to-pink-950/60 p-5 flex flex-col justify-between overflow-hidden">
    <div className="flex items-center justify-start gap-2 text-[11px] font-mono-tech text-pink-300 pr-24">
      <span>ANDROID QUICK TILES</span>
    </div>
    <div className="grid grid-cols-2 gap-3 my-auto">
      <div className="rounded-2xl bg-pink-500/20 border border-pink-400/35 p-3 flex flex-col gap-1.5">
        <FiVolume2 className="w-5 h-5 text-pink-200" />
        <span className="text-xs font-semibold text-white">Media Volume</span>
        <div className="h-1.5 rounded-full bg-white/15 overflow-hidden">
          <div className="w-2/3 h-full bg-pink-400 rounded-full" />
        </div>
      </div>
      <div className="rounded-2xl bg-white/5 border border-white/15 p-3 flex flex-col gap-1.5">
        <FiPower className="w-5 h-5 text-amber-300" />
        <span className="text-xs font-semibold text-white">Power Menu</span>
        <span className="text-[9px] text-slate-300">Accessibility Tile</span>
      </div>
    </div>
    <div className="text-[10px] font-mono-tech text-slate-400 border-t border-white/10 pt-2 flex justify-between">
      <span>React Native CLI</span>
      <span className="text-pink-300">No Root Needed</span>
    </div>
  </div>
);

const ProjectPreview = ({ project, className = "h-52" }) => {
  if (project.previewType === "gasconnect") {
    return (
      <div className={`w-full ${className}`}>
        <GasConnectVisual />
      </div>
    );
  }
  if (project.previewType === "trackerhub") {
    return (
      <div className={`w-full ${className}`}>
        <TrackerHubVisual />
      </div>
    );
  }
  if (project.previewType === "finance") {
    return (
      <div className={`w-full ${className}`}>
        <FinanceVisual />
      </div>
    );
  }
  if (project.previewType === "nfc") {
    return (
      <div className={`w-full ${className}`}>
        <NfcVisual />
      </div>
    );
  }
  if (project.previewType === "oms") {
    return (
      <div className={`w-full ${className}`}>
        <OmsVisual />
      </div>
    );
  }
  if (project.previewType === "quickcontrol") {
    return (
      <div className={`w-full ${className}`}>
        <QuickControlVisual />
      </div>
    );
  }

  return (
    <div
      className={`relative w-full ${className} overflow-hidden bg-slate-900/60`}
    >
      <img
        src={project.image}
        alt={project.title}
        className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
        loading="lazy"
      />
      {project.imageBlurredBadge && (
        <div className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-950/75 backdrop-blur-md border border-white/15 text-[10px] font-mono-tech text-slate-200">
          <FiLock className="w-3 h-3 text-orange-400" />
          {project.imageBlurredBadge}
        </div>
      )}
    </div>
  );
};

export default ProjectPreview;
