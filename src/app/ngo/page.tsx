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
      id: "impact",
      step: "04",
      label: "View Impact",
      desc: "Publish verified public ledger report",
      completed: false,
      active: disbursementRequests.some((r) => r.status === "APPROVED"),
      href: "/impact",
    },
  ];

  const nextStep = steps.find((s) => s.active && !s.completed);

  return (
    <div className="p-6 md:p-10 flex flex-col gap-8 max-w-5xl mx-auto font-sans text-slate-900">

      {/* ── Header ─────────────────────────────────────────── */}
      <div className="border-b border-slate-100 pb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Building2 className="w-4 h-4 text-blue-500" />
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">
              NGO Admin
            </span>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
            NGO Workspace
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            {ngo.name} — Follow the guided demo flow below.
          </p>
        </div>

        {/* Verification badge */}
        <div
          className={`flex items-center gap-2 text-xs px-3 py-2 rounded-xl border font-semibold h-fit w-fit shrink-0 ${
            ngo.verificationStatus === "VERIFIED"
              ? "bg-green-50 border-green-200 text-green-800"
              : "bg-amber-50 border-amber-200 text-amber-800"
          }`}
        >
          {ngo.verificationStatus === "VERIFIED" ? (
            <ShieldCheck className="w-4 h-4 text-green-600" />
          ) : (
            <AlertCircle className="w-4 h-4 text-amber-600" />
          )}
          <span>
            {ngo.verificationStatus === "VERIFIED"
              ? `Verified · Score ${ngo.verificationScore}%`
              : "Pending Verification"}
          </span>
        </div>
      </div>

      {/* ── Next Step Banner ────────────────────────────────── */}
      {nextStep && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between gap-4 p-4 rounded-xl bg-blue-50 border border-blue-200"
        >
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs font-black shrink-0">
              {nextStep.step}
            </div>
            <div>
              <span className="text-[10px] font-bold text-blue-500 uppercase tracking-widest">
                Next Demo Step
              </span>
              <p className="text-sm font-bold text-blue-900">{nextStep.label}</p>
              <p className="text-xs text-blue-600 font-medium">{nextStep.desc}</p>
            </div>
          </div>
          <Link
            href={nextStep.href}
            className="flex items-center gap-1.5 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-black shadow-sm shadow-blue-500/20 transition-all uppercase tracking-wider group shrink-0"
          >
            <span>Proceed</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
        </motion.div>
      )}

      {/* ── Stats Cards ──────────────────────────────────────── */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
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
              className="p-5 rounded-2xl border border-slate-200 bg-white shadow-sm flex flex-col gap-3 hover:shadow-md hover:border-blue-200 transition-all group"
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  {card.label}
                </span>
                <Icon className={`w-4 h-4 ${card.color} opacity-70`} />
              </div>
              <div>
                <span className="text-xl font-black text-slate-900 block leading-tight">
                  {card.value}
                </span>
                <span className="text-[10px] text-slate-500 font-medium mt-0.5 block">
                  {card.sub}
                </span>
              </div>
            </Link>
          );
        })}
      </div>

      {/* ── Wallet / Ledger Panel ──────────────────────────────── */}
      <div className="p-6 rounded-2xl border border-slate-200 bg-white shadow-sm flex flex-col gap-4">
        <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
          <Coins className="w-4 h-4 text-teal-600" />
          <h2 className="text-sm font-bold text-slate-800 uppercase tracking-wider">Escrow Wallet</h2>
          <span className="ml-auto text-[10px] font-bold text-slate-400 uppercase tracking-wider">Live Balances</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Active Campaign Escrow */}
          <div className="flex flex-col gap-2 p-4 rounded-xl bg-blue-50 border border-blue-200">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
              <span className="text-[10px] font-bold text-blue-600 uppercase tracking-wider">Active Campaign Escrow</span>
            </div>
            <span className="text-2xl font-black text-blue-700">RM 32,400</span>
            <span className="text-[10px] text-blue-600 font-medium">
              Locked · Released post-AI receipt match only
            </span>
          </div>

          {/* Restricted General Fund */}
          <div className="flex flex-col gap-2 p-4 rounded-xl bg-slate-50 border border-slate-200">
            <div className="flex items-center gap-2">
              <Lock className="w-3 h-3 text-slate-500" />
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Restricted General Fund</span>
            </div>
            <span className="text-2xl font-black text-slate-700">RM 4,500</span>
            <div className="flex items-start gap-1.5 mt-1 p-2 rounded-lg bg-amber-50 border border-amber-200">
              <span className="text-sm shrink-0">🔒</span>
              <span className="text-[10px] text-amber-800 font-semibold leading-relaxed">
                Surplus Rollover · Requires AI Disbursement Audit for operational access
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* ── Progress Steps ───────────────────────────────────── */}
      <div className="p-6 rounded-2xl border border-slate-200 bg-white shadow-sm flex flex-col gap-5">
        <div className="flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-blue-600" />
          <h2 className="text-sm font-bold text-slate-800 uppercase tracking-wider">
            Interactive Demo Progress
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {steps.map((step, idx) => (
            <div key={step.id} className="flex flex-col gap-2.5 relative">
              {/* Connector line */}
              {idx < steps.length - 1 && (
                <div className="absolute top-3.5 left-7 right-0 h-0.5 bg-slate-100 hidden md:block" />
              )}

              <div className="flex items-center gap-2.5 relative z-10">
                <div
                  className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0 border-2 ${
                    step.completed
                      ? "bg-green-500 border-green-500 text-white"
                      : step.active
                      ? "bg-blue-600 border-blue-600 text-white"
                      : "bg-white border-slate-200 text-slate-400"
                  }`}
                >
                  {step.completed ? "✓" : step.step}
                </div>
              </div>

              <div>
                <span className="block text-xs font-bold text-slate-900">{step.label}</span>
                <span className="block text-[10px] text-slate-500 font-medium leading-relaxed mt-0.5">
                  {step.desc}
                </span>
              </div>

              {step.active && !step.completed && (
                <Link
                  href={step.href}
                  className="inline-flex items-center gap-1 text-[10px] font-black text-blue-600 hover:text-blue-700 uppercase tracking-wide"
                >
                  <span>Go →</span>
                </Link>
              )}
              {step.completed && (
                <span className="inline-flex items-center gap-1 text-[10px] font-bold text-green-600 uppercase tracking-wide">
                  <CheckCircle className="w-3 h-3" /> Done
                </span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* ── Quick Actions ────────────────────────────────────── */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          {
            href: "/ngo/verification",
            icon: ShieldCheck,
            label: "KYB Verification",
            desc: "Verify your NGO credentials",
            color: "text-blue-600",
            bg: "bg-blue-50",
          },
          {
            href: "/ngo/campaign",
            icon: FolderHeart,
            label: "Campaign Builder",
            desc: "Create a new fundraising campaign",
            color: "text-teal-600",
            bg: "bg-teal-50",
          },
          {
            href: "/ngo/disbursement",
            icon: FileCheck,
            label: "Fund Disbursement",
            desc: "Submit quotation + receipt for AI audit",
            color: "text-purple-600",
            bg: "bg-purple-50",
          },
          {
            href: "/ngo/batch-entry",
            icon: BarChart3,
            label: "Batch Cash Entry",
            desc: "Log offline event cash donations",
            color: "text-amber-600",
            bg: "bg-amber-50",
          },
          {
            href: "/impact",
            icon: BarChart3,
            label: "Impact Ledger",
            desc: "View public audit impact report",
            color: "text-green-600",
            bg: "bg-green-50",
          },
        ].map(({ href, icon: Icon, label, desc, color, bg }) => (
          <Link
            key={href}
            href={href}
            className="flex items-center gap-4 p-4 rounded-2xl border border-slate-200 bg-white hover:shadow-md hover:border-blue-200 transition-all group"
          >
            <div className={`p-2.5 rounded-xl ${bg} shrink-0`}>
              <Icon className={`w-5 h-5 ${color}`} />
            </div>
            <div className="flex flex-col gap-0.5 flex-1 min-w-0">
              <span className="text-sm font-bold text-slate-800 group-hover:text-blue-700 transition-colors">
                {label}
              </span>
              <span className="text-xs text-slate-500 font-medium truncate">{desc}</span>
            </div>
            <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-blue-500 group-hover:translate-x-0.5 transition-all shrink-0" />
          </Link>
        ))}
      </div>
    </div>
  );
}
