"use client";

import React, { useState, useMemo } from "react";
import { useMockData } from "@/context/MockDataContext";
import { 
  Building2, 
  CheckCircle, 
  ShieldCheck, 
  ArrowRight,
  ShieldAlert,
  Shield,
  FileCheck,
  FolderHeart,
  AlertTriangle,
  XCircle
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";

export default function AdminDashboardPage() {
  const { campaigns, ngo, updateNgo, updateCampaignStatus, disbursementRequests } = useMockData();
  const router = useRouter();

  // Review states
  const [reviewNgoOpen, setReviewNgoOpen] = useState(false);

  // Dynamic calculations for stats
  const totalRegisteredNgos = 12 + (ngo.verificationStatus === "PENDING" ? 1 : 0);
  const totalVerifiedNgos = 12 + (ngo.verificationStatus === "VERIFIED" ? 1 : 0);
  const totalCampaigns = campaigns.length;

  const pendingCampaigns = campaigns.filter(c => c.status === "PENDING_APPROVAL");
  const flaggedAuditsCount = disbursementRequests.filter(r => r.geminiStatus === "MISMATCH").length;

  // Handle verification actions
  const handleApproveVerification = () => {
    updateNgo({
      verificationStatus: "VERIFIED",
      verificationScore: 96
    });
    setReviewNgoOpen(false);
  };

  const handleLockVerification = () => {
    updateNgo({
      verificationStatus: "LOCKED",
      verificationScore: 0
    });
    setReviewNgoOpen(false);
  };

  return (
    <div className="p-6 md:p-10 flex flex-col gap-8 max-w-5xl mx-auto font-sans text-slate-900">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-slate-100 pb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Shield className="w-5 h-5 text-purple-650" />
            <span className="text-[10px] font-bold uppercase tracking-widest text-purple-600">Super-Admin Console</span>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight bg-gradient-to-r from-slate-900 to-purple-900 bg-clip-text text-transparent">
            Super Admin Desk
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Review pending NGO KYB profiles, campaign budget structures, and AI audit mismatches.
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs bg-purple-50 border border-purple-200 px-3.5 py-2 rounded-xl text-purple-800 font-semibold h-fit w-fit">
          <span className="w-2 h-2 rounded-full bg-purple-500 animate-pulse" />
          <span>Active Role: Super Admin</span>
        </div>
      </div>

      {/* Stats Bar */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-2xl border border-slate-200 bg-white shadow-sm flex flex-col gap-1.5 hover:shadow-md transition-shadow">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">NGOs Registered</span>
          <span className="text-3xl font-black text-slate-900">{totalRegisteredNgos}</span>
          <span className="text-[10px] text-slate-500 font-semibold border-t border-slate-100 pt-2 mt-1">
            Total organizations logged
          </span>
        </div>

        <div className="p-6 rounded-2xl border border-slate-200 bg-white shadow-sm flex flex-col gap-1.5 hover:shadow-md transition-shadow">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">NGOs Verified</span>
          <span className="text-3xl font-black text-teal-600">{totalVerifiedNgos}</span>
          <span className="text-[10px] text-slate-500 font-semibold border-t border-slate-100 pt-2 mt-1">
            SSM matched & KYB active
          </span>
        </div>

        <div className="p-6 rounded-2xl border border-slate-200 bg-white shadow-sm flex flex-col gap-1.5 hover:shadow-md transition-shadow">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Total Campaigns</span>
          <span className="text-3xl font-black text-blue-600">{totalCampaigns}</span>
          <span className="text-[10px] text-slate-500 font-semibold border-t border-slate-100 pt-2 mt-1">
            Live & completed campaigns
          </span>
        </div>
      </div>

      {/* Task Queue Header */}
      <div>
        <h2 className="text-lg font-bold text-slate-900">Platform Tasks Queue</h2>
        <p className="text-xs text-slate-500 mt-0.5">Tasks requiring immediate manual validation or override clearance.</p>
      </div>

      {/* Single Column Review Cards Layout */}
      <div className="flex flex-col gap-6">
        
        {/* Card 1: Pending NGO Review */}
        <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-6 hover:shadow-md transition-all border-l-4 border-blue-500">
          <div className="flex items-start gap-4">
            <div className="p-3 rounded-xl bg-blue-50 text-blue-600 border border-blue-100 shrink-0">
              <Building2 className="w-6 h-6" />
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">KYB Registration Review</span>
              <h3 className="text-lg font-black text-slate-900">Pending NGO Profiles</h3>
              <p className="text-xs text-slate-550 leading-relaxed font-medium">
                {ngo.verificationStatus === "PENDING" 
                  ? "Helping Hands Foundation is awaiting SSM/ROS match validation." 
                  : "All organization profiles fully resolved."}
              </p>
            </div>
          </div>
          <button
            onClick={() => router.push("/admin/kyb")}
            className="w-full md:w-auto py-2.5 px-5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold shadow-md transition-all uppercase tracking-wider flex items-center justify-center gap-1.5 shrink-0"
          >
            <span>Review NGO</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Card 2: Pending Campaign Approvals */}
        <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-6 hover:shadow-md transition-all border-l-4 border-teal-500">
          <div className="flex items-start gap-4">
            <div className="p-3 rounded-xl bg-teal-50 text-teal-600 border border-teal-100 shrink-0">
              <FolderHeart className="w-6 h-6" />
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Campaign Target Review</span>
              <h3 className="text-lg font-black text-slate-900">Pending Campaign Setup</h3>
              <p className="text-xs text-slate-550 leading-relaxed font-medium">
                {pendingCampaigns.length > 0 
                  ? `Campaign "${pendingCampaigns[0].title}" requires budget allocation approvals.`
                  : "0 campaigns awaiting admin verification."}
              </p>
            </div>
          </div>
          {pendingCampaigns.length > 0 ? (
            <button
              onClick={() => router.push("/admin/campaigns")}
              className="w-full md:w-auto py-2.5 px-5 bg-teal-600 hover:bg-teal-700 text-white rounded-xl text-xs font-bold shadow-md transition-all uppercase tracking-wider flex items-center justify-center gap-1.5 shrink-0"
            >
              <span>Review</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <span className="text-[10px] text-teal-650 font-extrabold uppercase shrink-0 px-4 py-2.5 bg-teal-50 border border-teal-150 rounded-xl">
              Completed
            </span>
          )}
        </div>

        {/* Card 3: Flagged AI Audits */}
        <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-6 hover:shadow-md transition-all border-l-4 border-rose-500">
          <div className="flex items-start gap-4">
            <div className="p-3 rounded-xl bg-rose-50 text-rose-600 border border-rose-100 shrink-0">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Spend Audits Review</span>
              <h3 className="text-lg font-black text-slate-900">Flagged AI Mismatches</h3>
              <p className="text-xs text-slate-550 leading-relaxed font-medium">
                {flaggedAuditsCount > 0 
                  ? `${flaggedAuditsCount} disbursements flagged by Gemini due to receipt mismatches.`
                  : "Spend logs and invoices match automatically."}
              </p>
            </div>
          </div>
          <button
            onClick={() => router.push("/admin/audit")}
            className="w-full md:w-auto py-2.5 px-5 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-bold shadow-md transition-all uppercase tracking-wider flex items-center justify-center gap-1.5 shrink-0"
          >
            <span>Review Audit</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>

      {/* NGO KYB Review Side Drawer */}
      <AnimatePresence>
        {reviewNgoOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black z-40"
              onClick={() => setReviewNgoOpen(false)}
            />
            
            <motion.div 
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 20 }}
              className="fixed right-0 top-0 bottom-0 w-full md:w-[500px] bg-white border-l border-slate-200 z-50 p-6 md:p-8 overflow-y-auto no-scrollbar flex flex-col gap-6"
            >
              <div className="flex justify-between items-start">
                <div>
                  <h2 className="text-xl font-extrabold tracking-tight text-slate-950">SSM Registry Audit Desk</h2>
                  <p className="text-xs text-slate-400 mt-1">
                    Validate government SSM/ROS registries against uploaded bank statement scanned credentials.
                  </p>
                </div>
                <button 
                  onClick={() => setReviewNgoOpen(false)}
                  className="text-slate-400 hover:text-slate-600 transition-colors p-1"
                >
                  <XCircle className="w-5 h-5" />
                </button>
              </div>

              {/* Matching comparison ledger */}
              <div className="border border-slate-200 rounded-2xl p-5 bg-slate-50 flex flex-col gap-4 font-semibold text-xs">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Cross-Check Comparison Ledger</span>
                
                <div className="flex flex-col gap-3">
                  <div className="flex justify-between border-b border-slate-100 pb-2">
                    <span className="text-slate-500 font-medium">ROS/SSM Register Status:</span>
                    <span className="text-teal-600 font-bold uppercase">ACTIVE</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-100 pb-2">
                    <span className="text-slate-500 font-medium">Registry Holder Name:</span>
                    <span className="text-slate-900 font-bold uppercase">{ngo.name}</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-100 pb-2">
                    <span className="text-slate-500 font-medium">Uploaded Document Match:</span>
                    <span className="text-slate-800 font-bold uppercase">{ngo.bankName}</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-100 pb-2">
                    <span className="text-slate-500 font-medium">Registry ID:</span>
                    <span className="text-slate-800 font-bold font-mono">{ngo.registrationNumber}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500 font-medium">Composite Score Match:</span>
                    <span className="text-blue-600 font-bold">96% (SSM Verified)</span>
                  </div>
                </div>
              </div>

              {/* Status Display badge */}
              <div className="flex items-center gap-2 p-4 rounded-xl border border-slate-100 text-xs font-semibold bg-slate-50">
                <span className="text-slate-500">Current Status:</span>
                <span className={`px-2.5 py-1 rounded-md text-[10px] font-extrabold uppercase tracking-wide ${
                  ngo.verificationStatus === "VERIFIED" ? "bg-teal-50 border border-teal-200 text-teal-700" :
                  ngo.verificationStatus === "LOCKED" ? "bg-rose-50 border border-rose-200 text-rose-700" :
                  "bg-amber-50 border border-amber-200 text-amber-700"
                }`}>
                  {ngo.verificationStatus}
                </span>
              </div>

              {/* Action buttons */}
              <div className="flex items-center gap-3 mt-auto pt-6 border-t border-slate-100">
                <button
                  type="button"
                  onClick={handleLockVerification}
                  className="flex-1 py-3 border border-rose-200 bg-rose-50 text-rose-800 hover:bg-rose-100 font-bold rounded-xl text-xs uppercase tracking-wider transition-colors"
                >
                  Lock Organization
                </button>
                <button
                  type="button"
                  onClick={handleApproveVerification}
                  className="flex-1 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs uppercase tracking-wider shadow-md shadow-blue-500/25 transition-all"
                >
                  Approve KYB Profile
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
