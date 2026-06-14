"use client";

import React, { useState } from "react";
import { useMockData } from "@/context/MockDataContext";
import { Building2, ShieldCheck, CheckCircle2, XCircle, ArrowLeft, Shield } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

export default function AdminKybPage() {
  const { ngo, updateNgo } = useMockData();
  const [reviewNgoOpen, setReviewNgoOpen] = useState(false);
  const [selectedNgo, setSelectedNgo] = useState<any>(null);

  const mockNgos = [
    {
      name: "MERCY Malaysia",
      registrationNumber: "ROS-0104/1999-KUL",
      bankAccount: "9876543210",
      bankName: "CIMB Bank Berhad",
      verificationStatus: "VERIFIED" as const,
      verificationScore: 99,
      isContext: false
    },
    {
      name: "Yayasan Harapan",
      registrationNumber: "ROS-1102/2012-SEL",
      bankAccount: "5544332211",
      bankName: "Public Bank Berhad",
      verificationStatus: "VERIFIED" as const,
      verificationScore: 98,
      isContext: false
    }
  ];

  // Dynamic context NGO
  const activeNgoItem = {
    name: ngo.name,
    registrationNumber: ngo.registrationNumber,
    bankAccount: ngo.bankAccount,
    bankName: ngo.bankName,
    verificationStatus: ngo.verificationStatus,
    verificationScore: ngo.verificationScore,
    isContext: true
  };

  const allNgos = [activeNgoItem, ...mockNgos];

  const handleOpenReview = (item: any) => {
    setSelectedNgo(item);
    setReviewNgoOpen(true);
  };

  const handleApproveVerification = () => {
    if (selectedNgo?.isContext) {
      updateNgo({
        verificationStatus: "VERIFIED",
        verificationScore: 96
      });
      // Update local state to reflect change inside drawer
      setSelectedNgo((prev: any) => prev ? { ...prev, verificationStatus: "VERIFIED", verificationScore: 96 } : null);
    }
    setReviewNgoOpen(false);
  };

  const handleLockVerification = () => {
    if (selectedNgo?.isContext) {
      updateNgo({
        verificationStatus: "LOCKED",
        verificationScore: 0
      });
      setSelectedNgo((prev: any) => prev ? { ...prev, verificationStatus: "LOCKED", verificationScore: 0 } : null);
    }
    setReviewNgoOpen(false);
  };

  return (
    <div className="p-6 md:p-10 flex flex-col gap-8 max-w-5xl mx-auto font-sans text-slate-900 relative">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-slate-100 pb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Shield className="w-5 h-5 text-purple-650" />
            <span className="text-[10px] font-bold uppercase tracking-widest text-purple-600">Super-Admin Registry Control</span>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight bg-gradient-to-r from-slate-900 to-purple-900 bg-clip-text text-transparent">
            KYB Registration Reviews
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Validate NGO credentials against official SSM/ROS records and authorize active bank accounts.
          </p>
        </div>
        <Link
          href="/admin"
          className="inline-flex items-center gap-1.5 px-4 py-2 bg-white hover:bg-slate-50 border border-slate-200 text-xs font-bold rounded-xl text-slate-700 transition-colors h-fit uppercase tracking-wider"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Admin Workspace</span>
        </Link>
      </div>

      {/* NGO List Card Grid */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Registered Organizations</span>
          <span className="text-[10px] font-bold px-2 py-0.5 bg-slate-200 text-slate-700 rounded">
            {allNgos.length} Logged
          </span>
        </div>

        <div className="divide-y divide-slate-100">
          {allNgos.map((item, idx) => (
            <div key={idx} className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-slate-50/50 transition-colors">
              <div className="flex items-start gap-4">
                <div className={`p-3 rounded-xl border shrink-0 ${
                  item.verificationStatus === "VERIFIED" ? "bg-teal-50 border-teal-100 text-teal-600" :
                  item.verificationStatus === "LOCKED" ? "bg-rose-50 border-rose-100 text-rose-600" :
                  "bg-amber-50 border-amber-100 text-amber-600 animate-pulse"
                }`}>
                  <Building2 className="w-6 h-6" />
                </div>
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-2.5">
                    <span className="text-sm font-bold text-slate-900">{item.name}</span>
                    {item.isContext && (
                      <span className="px-2 py-0.5 bg-blue-50 border border-blue-200 text-blue-700 rounded text-[9px] font-bold uppercase tracking-wider">
                        Demo Active
                      </span>
                    )}
                  </div>
                  <span className="text-[10px] font-mono text-slate-400">{item.registrationNumber}</span>
                  <span className="text-[10px] text-slate-500 font-medium mt-1">
                    Bank Account: <strong className="text-slate-700">{item.bankName} ({item.bankAccount})</strong>
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex flex-col items-end gap-1">
                  <span className={`px-2.5 py-1 rounded-md text-[10px] font-extrabold uppercase tracking-wide border ${
                    item.verificationStatus === "VERIFIED" ? "bg-teal-50 border-teal-200 text-teal-700" :
                    item.verificationStatus === "LOCKED" ? "bg-rose-50 border-rose-200 text-rose-700" :
                    "bg-amber-50 border-amber-200 text-amber-700"
                  }`}>
                    {item.verificationStatus}
                  </span>
                  {item.verificationStatus !== "PENDING" && (
                    <span className="text-[9px] text-slate-400 font-bold">
                      Confidence Score: {item.verificationScore}%
                    </span>
                  )}
                </div>
                <button
                  onClick={() => handleOpenReview(item)}
                  className="px-4 py-2 bg-slate-950 hover:bg-slate-800 text-white font-bold rounded-xl text-xs uppercase tracking-wider transition-colors shadow-sm"
                >
                  Review NGO
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* NGO KYB Review Side Drawer */}
      <AnimatePresence>
        {reviewNgoOpen && selectedNgo && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black z-45"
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
                  className="text-slate-400 hover:text-slate-650 p-1"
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
                    <span className="text-teal-605 font-bold uppercase">ACTIVE</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-100 pb-2">
                    <span className="text-slate-500 font-medium">Registry Holder Name:</span>
                    <span className="text-slate-900 font-bold uppercase">{selectedNgo.name}</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-100 pb-2">
                    <span className="text-slate-500 font-medium">Uploaded Document Match:</span>
                    <span className="text-slate-850 font-bold uppercase">{selectedNgo.bankName}</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-100 pb-2">
                    <span className="text-slate-500 font-medium">Registry ID:</span>
                    <span className="text-slate-800 font-bold font-mono">{selectedNgo.registrationNumber}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500 font-medium">Composite Score Match:</span>
                    <span className="text-blue-600 font-bold">{selectedNgo.isContext ? "96% (SSM Verified)" : `${selectedNgo.verificationScore}% Verified`}</span>
                  </div>
                </div>
              </div>

              {/* Status Display badge */}
              <div className="flex items-center gap-2 p-4 rounded-xl border border-slate-100 text-xs font-semibold bg-slate-50">
                <span className="text-slate-505">Current Status:</span>
                <span className={`px-2.5 py-1 rounded-md text-[10px] font-extrabold uppercase tracking-wide border ${
                  selectedNgo.verificationStatus === "VERIFIED" ? "bg-teal-50 border-teal-200 text-teal-700" :
                  selectedNgo.verificationStatus === "LOCKED" ? "bg-rose-50 border-rose-200 text-rose-700" :
                  "bg-amber-50 border-amber-200 text-amber-700"
                }`}>
                  {selectedNgo.verificationStatus}
                </span>
              </div>

              {/* Action buttons */}
              {selectedNgo.isContext ? (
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
                    className="flex-1 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs uppercase tracking-wider shadow-md shadow-blue-500/20 transition-all"
                  >
                    Approve KYB Profile
                  </button>
                </div>
              ) : (
                <div className="text-center text-[10px] text-slate-400 mt-auto pt-6 border-t border-slate-100 font-bold uppercase tracking-wider">
                  Audit Completed • Registry is Immutably Logged
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
