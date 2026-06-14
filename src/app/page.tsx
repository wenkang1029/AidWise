"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ShieldCheck,
  TrendingUp,
  FileCheck,
  ArrowRight,
  Activity,
  Search,
  AlertCircle,
  Sparkles,
  BarChart3
} from "lucide-react";
import { motion } from "framer-motion";

const problems = [
  {
    title: "Unverified NGOs",
    description:
      "No formal digital protocol currently verifies whether a charity represents a legitimate organisation before they start fundraising.",
    badState: "Fake or defunct NGOs raise funds undetected",
    solution: "Dual-tier KYB: Government ROS/SSM API + AI bank statement cross-validation.",
    icon: AlertCircle,
    accent: "blue",
  },
  {
    title: "Zero Accountability",
    description:
      "Donors have no visibility into how their contributions are spent after transfer, creating a deep trust deficit in charity disbursements.",
    badState: "Funds vanish into generic administration",
    solution: "Immutable AI-verified public audit ledger maps every expenditure.",
    icon: Search,
    accent: "teal",
  },
  {
    title: "Manual Compliance",
    description:
      "LHDN tax exemption certificates and CP8 receipts are processed entirely by hand, delaying donor tax reliefs by months.",
    badState: "Months of paperwork and delays for donors",
    solution: "Automated CP8 PDF receipt generation on every confirmed donation.",
    icon: FileCheck,
    accent: "blue",
  },
  {
    title: "Opaque Fund Allocation",
    description:
      "NGO admins manually categorise budget items with no structured escrow or sub-goal tracking per campaign.",
    badState: "No structured escrow — funds pooled generically",
    solution: "AI parses uploaded budget documents and auto-generates structured sub-goals.",
    icon: TrendingUp,
    accent: "teal",
  },
];

const trustSteps = [
  {
    step: "01",
    title: "Dual-Tier NGO Verification",
    desc: "Strict Know Your Business (KYB) onboarding cross-references government registries (ROS/SSM) with AI-powered bank statement validation to ensure absolute legitimacy."
  },
  {
    step: "02",
    title: "Smart Campaign Creation",
    desc: "Our Multimodal AI budget parser automatically converts raw operational documents into transparent, donor-facing funding allocations."
  },
  {
    step: "03",
    title: "Omnichannel Collection & Tax Compliance",
    desc: "Donors control their pledge allocations with automated LHDN CP8 tax receipt issuance. Physical cash donations are strictly governed via AI OCR batch validation."
  },
  {
    step: "04",
    title: "AI-Audited Disbursements",
    desc: "Donations are secured in a platform escrow account. Gemini AI strictly reconciles uploaded vendor quotations against final receipts before a single ringgit is released to the NGO."
  },
  {
    step: "05",
    title: "Immutable Ledger & Impact",
    desc: "Every approved financial transaction is published to a public audit ledger, closing the transparency loop with AI-drafted, evidence-based impact reports."
  },
];

const metrics = [
  { label: "Verified NGOs", value: "3", sub: "Active on platform" },
  { label: "Active Campaigns", value: "14", sub: "With escrow sub-goals" },
  { label: "Funds Audited", value: "RM 50,000+", sub: "AI-reconciled disbursements" },
];

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen font-sans text-slate-900 bg-slate-50 relative overflow-hidden">
      
      {/* Background Soft Gradients */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-blue-100/30 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 w-[600px] h-[600px] bg-teal-100/20 rounded-full blur-[140px] pointer-events-none" />

      {/* ── Nav ──────────────────────────────────────────── */}
      <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-slate-200/80 px-6 md:px-12 py-4 flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-3">
          <Image
            src="/aidwise-logo.png"
            alt="AidWise"
            width={34}
            height={34}
            className="rounded-xl object-contain shadow-sm"
          />
          <div className="leading-none">
            <span className="text-xl font-extrabold tracking-tight text-slate-900">Aid</span>
            <span className="text-xl font-extrabold tracking-tight text-teal-600">Wise</span>
          </div>
        </div>

        <nav className="hidden md:flex items-center gap-6 text-xs font-bold uppercase tracking-wider text-slate-500">
          <a href="#how-it-works" className="hover:text-slate-900 transition-colors">How It Works</a>
          <a href="#problems" className="hover:text-slate-900 transition-colors">Why AidWise</a>
          <Link
            href="/demo"
            className="ml-2 flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white font-extrabold px-4 py-2.5 rounded-xl transition-all shadow-md shadow-blue-500/15"
          >
            <Sparkles className="w-3.5 h-3.5" />
            Try Demo Flow
          </Link>
        </nav>

        <Link
          href="/demo"
          className="md:hidden flex items-center gap-1.5 bg-blue-600 text-white font-bold px-3.5 py-2 rounded-xl text-xs uppercase tracking-wider shadow-sm"
        >
          Demo
        </Link>
      </header>

      <main className="flex flex-col gap-24 md:gap-32 pb-24 relative z-10">

        {/* ── Hero ─────────────────────────────────────────── */}
        <section className="flex flex-col items-center text-center gap-8 max-w-4xl mx-auto px-6 pt-20 md:pt-28">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center gap-4"
          >
            <div className="flex items-center justify-center gap-4 mb-2">
              <Image
                src="/aidwise-logo.png"
                alt="AidWise Logo"
                width={80}
                height={80}
                className="rounded-2xl object-contain shadow-xl border border-slate-100"
              />
            </div>

            <h1 className="text-4xl md:text-6xl font-black tracking-tight bg-gradient-to-r from-slate-950 via-blue-905 to-teal-800 bg-clip-text text-transparent leading-[1.1] max-w-3xl">
              AI-Powered NGO Crowdfunding
            </h1>
            <p className="text-lg md:text-xl font-bold text-slate-500 tracking-wide mt-1">
              Transparent &middot; Verified &middot; Accountable
            </p>
            <p className="text-sm md:text-base text-slate-550 leading-relaxed font-medium max-w-2xl mt-2">
              AidWise digitises the entire donation lifecycle — from KYB-grade NGO verification and AI-audited fund disbursement, to publicly checkable outcome ledgers.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="flex items-center justify-center"
          >
            <Link
              href="/demo"
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-extrabold px-10 py-4.5 rounded-2xl shadow-lg shadow-blue-500/20 hover:shadow-xl transition-all group text-xs uppercase tracking-widest"
            >
              <span>Explore the Interactive Demo</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </motion.div>
        </section>

        {/* ── Platform Metrics ────────────────────────────── */}
        <section className="px-6 md:px-12 max-w-5xl mx-auto w-full">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {metrics.map((m) => (
              <div
                key={m.label}
                className="p-6 rounded-2xl border border-slate-200 bg-white shadow-sm hover:shadow-md transition-shadow text-center flex flex-col gap-1"
              >
                <span className="text-3xl font-black tracking-tight text-blue-600">{m.value}</span>
                <span className="text-xs font-bold text-slate-900 uppercase tracking-wide mt-1">{m.label}</span>
                <span className="text-[10px] text-slate-400 font-semibold">{m.sub}</span>
              </div>
            ))}
          </motion.div>
        </section>

        {/* ── Problem Statement ────────────────────────────── */}
        <section id="problems" className="px-6 md:px-12 max-w-6xl mx-auto w-full flex flex-col gap-12">
          <div className="flex flex-col items-center text-center gap-3 max-w-2xl mx-auto">
            <span className="text-[10px] font-bold text-blue-600 uppercase tracking-widest">Why AidWise</span>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">
              Restoring Trust to Charitable Giving
            </h2>
            <p className="text-sm text-slate-500 font-medium leading-relaxed">
              The Malaysian charity sector faces critical structural challenges in accountability, verification, and regulatory compliance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {problems.map((prob, idx) => {
              const Icon = prob.icon;
              return (
                <div
                  key={prob.title}
                  className="flex flex-col rounded-2xl border border-slate-200 p-6 bg-white gap-4 hover:-translate-y-1 hover:shadow-md hover:border-slate-300 transition-all duration-300"
                >
                  <div className="flex items-center gap-3">
                    <div className={`p-2.5 rounded-xl shrink-0 ${prob.accent === "blue" ? "bg-blue-50 text-blue-600 border border-blue-100" : "bg-teal-50 text-teal-600 border border-teal-100"}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-extrabold text-slate-900 text-base">{prob.title}</h3>
                  </div>

                  <p className="text-xs text-slate-500 leading-relaxed font-semibold">
                    {prob.description}
                  </p>

                  <div className="border-t border-slate-100 pt-4 flex flex-col gap-3">
                    <div className="flex items-start gap-2.5">
                      <span className="text-[9px] font-bold text-red-500 px-1.5 py-0.5 bg-red-50 border border-red-100 rounded uppercase tracking-wider shrink-0 mt-0.5">Before</span>
                      <span className="text-xs text-slate-700 font-semibold leading-relaxed">{prob.badState}</span>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <span className="text-[9px] font-bold text-green-700 px-1.5 py-0.5 bg-green-50 border border-green-100 rounded uppercase tracking-wider shrink-0 mt-0.5">AidWise</span>
                      <span className="text-xs text-slate-900 font-bold leading-relaxed">{prob.solution}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* ── Trust Protocol Steps ────────────────────────── */}
        <section id="how-it-works" className="px-6 md:px-12 max-w-6xl mx-auto w-full flex flex-col gap-12">
          <div className="flex flex-col items-center text-center gap-3 max-w-xl mx-auto">
            <span className="text-[10px] font-bold text-blue-600 uppercase tracking-widest">How It Works</span>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">
              The AidWise Trust Protocol
            </h2>
            <p className="text-sm text-slate-500 font-medium leading-relaxed">
              Every step is verified, automated, and publicly logged to guarantee absolute financial integrity.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-5">
            {trustSteps.map((item, idx) => (
              <div
                key={item.step}
                className="flex flex-col gap-4 p-5 rounded-2xl border border-slate-205 bg-white hover:shadow-md hover:border-blue-200 transition-all"
              >
                <span className="text-4xl font-black text-blue-100/80 leading-none">{item.step}</span>
                <div className="flex flex-col gap-1">
                  <h4 className="font-extrabold text-sm text-slate-900 leading-snug">{item.title}</h4>
                  <p className="text-[11px] text-slate-450 leading-relaxed font-semibold">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── CTA ──────────────────────────────────────────── */}
        <section className="px-6 max-w-3xl mx-auto w-full">
          <div className="flex flex-col items-center text-center gap-6 p-10 md:p-14 rounded-3xl bg-gradient-to-br from-blue-650 via-blue-600 to-teal-600 text-white shadow-xl shadow-blue-500/15">
            <div className="flex items-center gap-3">
              <Image
                src="/aidwise-logo.png"
                alt="AidWise"
                width={40}
                height={40}
                className="rounded-xl object-contain shadow-md"
              />
              <span className="text-2xl font-black tracking-tight">AidWise</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight">
              Ready to Explore the Guided Demo?
            </h2>
            <p className="text-xs text-blue-105 font-medium max-w-md leading-relaxed">
              Step through the full trust protocol — from NGO verification and campaign creation, to AI spend auditing and public ledger approvals.
            </p>
            <Link
              href="/demo"
              className="flex items-center gap-2 bg-white hover:bg-slate-50 text-blue-700 font-extrabold px-8 py-4.5 rounded-xl shadow-md transition-all text-xs uppercase tracking-widest group"
            >
              <span>Start Interactive Demo</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>
        </section>
      </main>

      {/* ── Footer ───────────────────────────────────────── */}
      <footer className="border-t border-slate-200 px-6 md:px-12 py-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-400 max-w-6xl mx-auto w-full">
        <div className="flex items-center gap-2 font-medium">
          <Image src="/aidwise-logo.png" alt="AidWise" width={20} height={20} className="rounded object-contain opacity-60" />
          <span>© 2026 AidWise</span>
        </div>
        <span className="font-bold uppercase tracking-wider text-slate-400">Interactive Prototype v2.0</span>
      </footer>
    </div>
  );
}
