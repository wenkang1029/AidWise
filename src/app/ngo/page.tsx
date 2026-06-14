"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import { useMockData } from "@/context/MockDataContext";
import {
  CheckCircle,
  FolderHeart,
  ArrowRight,
  ShieldCheck,
  AlertCircle,
  FileCheck,
  BarChart3,
  Building2,
  TrendingUp,
  Coins,
  Clock,
  Lock
} from "lucide-react";
import { motion } from "framer-motion";

export default function NgoDashboardPage() {
  const { ngo, campaigns, disbursementRequests } = useMockData();

  const campaignCount = campaigns.length;
  const liveCampaigns = campaigns.filter((c) => c.status === "LIVE").length;
  const totalRaised = campaigns.reduce((s, c) => s + c.raisedAmount, 0);
  const pendingAudits = disbursementRequests.filter(
    (r) =>
      r.status === "QUOTATION_UPLOADED" ||
      r.status === "RECEIPT_UPLOADED" ||
      r.status === "PROCESSING"
  ).length;

  const steps = [
    {
      id: "verify",
      step: "01",
      label: "Verify NGO",
      desc: "SSM registration & bank statement scan",
      completed: ngo.verificationStatus === "VERIFIED",
      active: ngo.verificationStatus !== "VERIFIED",
      href: "/ngo/verification",
    },
    {
      id: "create",
      step: "02",
      label: "Create Campaign",
      desc: "AI budget parser → escrow sub-goals",
      completed: campaignCount > 0 && ngo.verificationStatus === "VERIFIED",
      active: ngo.verificationStatus === "VERIFIED",
      href: "/ngo/campaign",
    },
    {
      id: "disburse",
      step: "03",
      label: "Fund Disbursement",
      desc: "Upload quotation + receipt → AI audit",
      completed: disbursementRequests.some((r) => r.status === "APPROVED"),
      active: campaignCount > 0 && ngo.verificationStatus === "VERIFIED",
      href: "/ngo/disbursement",
    },
    {
      id: "publish-report",
      step: "04",
      label: "Publish Report",
      desc: "Log spend summary & photos to public ledger",
      completed: campaigns.some((c) => c.impactReport && c.impactReport.published),
      active: disbursementRequests.some((r) => r.status === "APPROVED"),
      href: "/ngo/publish-report",
    },
  ];

  const nextStep = steps.find((s) => s.active && !s.completed);

  return (
    <div className="p-4 md:p-6 flex flex-col gap-4 max-w-6xl mx-auto font-sans text-slate-900">

      {/* ── Header ─────────────────────────────────────────── */}
      <div className="border-b border-slate-100 pb-3 flex flex-row items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-0.5">
            <Building2 className="w-3.5 h-3.5 text-blue-500" />
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
              NGO Admin
            </span>
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 leading-none">
            NGO Workspace
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            {ngo.name} — Follow the guided demo flow.
          </p>
        </div>

        {/* Verification badge */}
        <div
          className={`flex items-center gap-1.5 text-[10px] px-2.5 py-1.5 rounded-xl border font-semibold h-fit w-fit shrink-0 ${
            ngo.verificationStatus === "VERIFIED"
              ? "bg-green-50 border-green-200 text-green-800"
              : "bg-amber-50 border-amber-200 text-amber-800"
          }`}
        >
          {ngo.verificationStatus === "VERIFIED" ? (
            <ShieldCheck className="w-3.5 h-3.5 text-green-600" />
          ) : (
            <AlertCircle className="w-3.5 h-3.5 text-amber-600" />
          )}
          <span>
            {ngo.verificationStatus === "VERIFIED"
              ? `Verified · Score ${ngo.verificationScore}%`
              : "Pending Verification"}
          </span>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left Column: Wallet, Stepper, Actions (span 7) */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          {/* ── Wallet / Ledger Panel ──────────────────────────────── */}
          <div className="p-4 rounded-2xl border border-slate-200 bg-white shadow-sm flex flex-col gap-3">
            <div className="flex items-center gap-2 border-b border-slate-100 pb-2">
              <Coins className="w-4 h-4 text-teal-600" />
              <h2 className="text-xs font-bold text-slate-800 uppercase tracking-wider">Escrow Wallet</h2>
              <span className="ml-auto text-[10px] font-bold text-slate-400 uppercase tracking-wider">Live Balances</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* Active Campaign Escrow */}
              <div className="flex flex-col gap-1.5 p-3.5 rounded-xl bg-blue-50 border border-blue-200">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                  <span className="text-[10px] font-bold text-blue-600 uppercase tracking-wider">Active Campaign Escrow</span>
                </div>
                <span className="text-xl font-black text-blue-700">RM 32,400</span>
                <span className="text-[10px] text-blue-600 font-medium">
                  Locked · Released post-AI receipt match only
                </span>
              </div>

              {/* Restricted General Fund */}
              <div className="flex flex-col gap-1.5 p-3.5 rounded-xl bg-slate-50 border border-slate-200 justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <Lock className="w-3 h-3 text-slate-500" />
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Restricted General Fund</span>
                  </div>
                  <span className="text-xl font-black text-slate-700">RM 4,500</span>
                </div>
                <div className="flex items-start gap-1 p-1.5 rounded-lg bg-amber-50 border border-amber-200 mt-1">
                  <span className="text-[10px] text-amber-800 font-semibold leading-snug">
                    🔒 Surplus Rollover · Needs AI disbursement audit
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* ── Progress Steps ───────────────────────────────────── */}
          <div className="p-4 rounded-2xl border border-slate-200 bg-white shadow-sm flex flex-col gap-3">
            <div className="flex items-center gap-2 border-b border-slate-100 pb-2">
              <TrendingUp className="w-4 h-4 text-blue-600" />
              <h2 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                Interactive Demo Progress
              </h2>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {steps.map((step, idx) => (
                <div key={step.id} className="flex flex-col gap-1.5 p-2.5 rounded-xl border border-slate-100 bg-slate-50/50 hover:bg-slate-50 transition-colors">
                  <div className="flex items-center justify-between">
                    <div
                      className={`w-5.5 h-5.5 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 border-2 ${
                        step.completed
                          ? "bg-green-500 border-green-500 text-white"
                          : step.active
                          ? "bg-blue-600 border-blue-600 text-white"
                          : "bg-white border-slate-200 text-slate-400"
                      }`}
                    >
                      {step.completed ? "✓" : step.step}
                    </div>
                    {step.completed ? (
                      <span className="text-[9px] font-bold text-green-600 uppercase">Done</span>
                    ) : step.active ? (
                      <Link
                        href={step.href}
                        className="text-[9px] font-black text-blue-600 hover:text-blue-700 uppercase"
                      >
                        Go →
                      </Link>
                    ) : (
                      <span className="text-[9px] font-bold text-slate-400 uppercase">Locked</span>
                    )}
                  </div>

                  <div>
                    <span className="block text-[11px] font-bold text-slate-900 leading-tight">{step.label}</span>
                    <span className="block text-[9px] text-slate-500 font-medium leading-tight mt-0.5">
                      {step.desc}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ── Quick Actions ────────────────────────────────────── */}
          <div className="p-4 rounded-2xl border border-slate-200 bg-white shadow-sm flex flex-col gap-3">
            <div className="flex items-center gap-2 border-b border-slate-100 pb-2">
              <FolderHeart className="w-4 h-4 text-indigo-600" />
              <h2 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                Quick Actions
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {[
                {
                  href: "/ngo/verification",
                  icon: ShieldCheck,
                  label: "KYB Verification",
                  desc: "NGO credentials",
                  color: "text-blue-600",
                  bg: "bg-blue-50",
                },
                {
                  href: "/ngo/campaign",
                  icon: FolderHeart,
                  label: "Campaign Builder",
                  desc: "Create campaign",
                  color: "text-teal-600",
                  bg: "bg-teal-50",
                },
                {
                  href: "/ngo/disbursement",
                  icon: FileCheck,
                  label: "Fund Disbursement",
                  desc: "AI invoice audit",
                  color: "text-purple-600",
                  bg: "bg-purple-50",
                },
                {
                  href: "/ngo/batch-entry",
                  icon: BarChart3,
                  label: "Batch Cash Entry",
                  desc: "Log offline cash",
                  color: "text-amber-600",
                  bg: "bg-amber-50",
                },
                {
                  href: "/ngo/publish-report",
                  icon: FileCheck,
                  label: "Publish Report",
                  desc: "Log spend summary and photos to ledger",
                  color: "text-green-600",
                  bg: "bg-green-50",
                },
              ].map(({ href, icon: Icon, label, desc, color, bg }) => (
                <Link
                  key={href}
                  href={href}
                  className="flex items-center gap-3 p-3 rounded-xl border border-slate-200 bg-white hover:shadow-sm hover:border-blue-200 transition-all group"
                >
                  <div className={`p-2 rounded-lg ${bg} shrink-0`}>
                    <Icon className={`w-4 h-4 ${color}`} />
                  </div>
                  <div className="flex flex-col gap-0.5 flex-1 min-w-0">
                    <span className="text-xs font-bold text-slate-800 group-hover:text-blue-700 transition-colors truncate">
                      {label}
                    </span>
                    <span className="text-[10px] text-slate-500 font-medium truncate">{desc}</span>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-300 group-hover:text-blue-500 group-hover:translate-x-0.5 transition-all shrink-0" />
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Next Step and Stats Cards (span 5) */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          {/* Next Step Card */}
          {nextStep && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col justify-between gap-3 p-4 rounded-2xl bg-blue-50 border border-blue-200 shadow-sm"
            >
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs font-black shrink-0">
                  {nextStep.step}
                </div>
                <div>
                  <span className="text-[9px] font-bold text-blue-500 uppercase tracking-widest block">
                    Next Demo Step
                  </span>
                  <p className="text-sm font-bold text-blue-900 leading-tight mt-0.5">{nextStep.label}</p>
                  <p className="text-xs text-blue-600 font-medium mt-0.5 leading-snug">{nextStep.desc}</p>
                </div>
              </div>
              <Link
                href={nextStep.href}
                className="flex items-center justify-center gap-1.5 w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-black shadow-sm shadow-blue-500/20 transition-all uppercase tracking-wider group"
              >
                <span>Proceed to Step {nextStep.step}</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
            </motion.div>
          )}

          {/* Stats 2x2 Grid */}
          <div className="grid grid-cols-2 gap-3.5">
            {[
              {
                label: "Verification",
                value: ngo.verificationStatus === "VERIFIED" ? "VERIFIED" : "PENDING",
                sub: ngo.verificationStatus === "VERIFIED"
                  ? `${ngo.verificationScore}% score`
                  : "Click to verify →",
                icon: ShieldCheck,
                color: ngo.verificationStatus === "VERIFIED" ? "text-green-600" : "text-amber-600",
                href: "/ngo/verification",
              },
              {
                label: "Total Campaigns",
                value: campaignCount,
                sub: `${liveCampaigns} live`,
                icon: FolderHeart,
                color: "text-blue-600",
                href: "/ngo/campaign",
              },
              {
                label: "Total Raised",
                value: `RM ${totalRaised.toLocaleString()}`,
                sub: "Held in escrow",
                icon: Coins,
                color: "text-teal-600",
                href: "/donor",
              },
              {
                label: "Pending Audits",
                value: pendingAudits,
                sub: pendingAudits > 0 ? "Awaiting AI match" : "All clear",
                icon: FileCheck,
                color: pendingAudits > 0 ? "text-amber-600" : "text-green-600",
                href: "/admin/audit",
              },
            ].map((card) => {
              const Icon = card.icon;
              return (
                <Link
                  key={card.label}
                  href={card.href}
                  className="p-4 rounded-2xl border border-slate-200 bg-white shadow-sm flex flex-col justify-between h-28 hover:shadow-md hover:border-blue-200 transition-all group"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block truncate">
                      {card.label}
                    </span>
                    <Icon className={`w-4 h-4 ${card.color} opacity-70 shrink-0`} />
                  </div>
                  <div>
                    <span className="text-lg font-black text-slate-900 block leading-tight truncate">
                      {card.value}
                    </span>
                    <span className="text-[9px] text-slate-500 font-semibold mt-0.5 block leading-tight truncate">
                      {card.sub}
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
