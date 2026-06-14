"use client";

import React, { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { useMockData } from "@/context/MockDataContext";
import {
  Receipt,
  Upload,
  Sparkles,
  RefreshCw,
  ArrowRight,
  ShieldCheck,
  Building2,
  BadgeCheck,
  AlertTriangle,
  XCircle,
  CheckCircle2,
  FileCheck,
  Info,
  Coins
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function NgoDisbursementPage() {
  const router = useRouter();
  const { campaigns, disbursementRequests, releaseCampaignFunds } = useMockData();
  const liveCampaigns = campaigns.filter((c) => c.status === "LIVE");

  const [selectedCampaignId, setSelectedCampaignId] = useState(liveCampaigns[0]?.id || "");
  const [requestAmount, setRequestAmount] = useState<number>(10000);
  const [quotationFile, setQuotationFile] = useState<File | null>(null);
  const [receiptFile, setReceiptFile] = useState<File | null>(null);
  const [purpose, setPurpose] = useState("Purchase of HDPE pipes and water distribution pumps");

  const selectedCampaign = useMemo(() => {
    return campaigns.find(c => c.id === selectedCampaignId);
  }, [campaigns, selectedCampaignId]);

  const campaignBalances = useMemo(() => {
    if (!selectedCampaign) {
      return { 
        totalRaised: 0, 
        totalOffline: 0, 
        totalOnline: 0, 
        totalDisbursed: 0, 
        remainingOffline: 0, 
        remainingOnline: 0, 
        availableDisburse: 0 
      };
    }
    const totalRaised = selectedCampaign.raisedAmount;
    const totalOffline = selectedCampaign.donationList
      .filter(d => d.channel === "OFFLINE_CASH")
      .reduce((sum, d) => sum + d.amount, 0);
    const totalOnline = totalRaised - totalOffline;
    const totalDisbursed = selectedCampaign.auditLedger.reduce((sum, entry) => sum + entry.amount, 0);
    const remainingOffline = Math.max(0, totalOffline - totalDisbursed);
    const remainingOnline = Math.max(0, totalOnline - Math.max(0, totalDisbursed - totalOffline));
    const availableDisburse = remainingOffline + remainingOnline;

    return {
      totalRaised,
      totalOffline,
      totalOnline,
      totalDisbursed,
      remainingOffline,
      remainingOnline,
      availableDisburse
    };
  }, [selectedCampaign]);

  const [auditStep, setAuditStep] = useState<"idle" | "processing" | "result">("idle");
  const [processingStep, setProcessingStep] = useState(0);
  const [showMismatch, setShowMismatch] = useState(false);

  const processingLogs = [
    "Reading uploaded quotation document via Gemini Multimodal...",
    "Extracting vendor details, line items & total amounts...",
    "Cross-referencing with submitted receipt scans...",
    "Reconciling against approved campaign sub-goal budget...",
  ];

  const discrepancies = [
    { field: "Vendor Name", quotationValue: "Borneo Build Supplies", receiptValue: "Borneo Build Supply Corp" },
    { field: "HDPE Pipes Quantity", quotationValue: "50 units @ RM 200", receiptValue: "45 units @ RM 220" },
    { field: "Total Amount", quotationValue: "RM 10,000.00", receiptValue: "RM 10,400.00" },
  ];

  const loadSampleFiles = () => {
    setQuotationFile(new File(["q"], "vendor_quotation_borneo_pipes.pdf"));
    setReceiptFile(new File(["r"], "vendor_receipt_borneo_pipes.pdf"));
  };

  const handleRunAudit = async () => {
    if (!quotationFile || !receiptFile) {
      alert("Please upload both quotation and receipt files.");
      return;
    }
    setAuditStep("processing");
    setProcessingStep(0);
    for (let i = 0; i < processingLogs.length; i++) {
      setProcessingStep(i);
      await new Promise((r) => setTimeout(r, 1100));
    }
    setAuditStep("result");
  };

  return (
    <div className="p-4 md:p-6 flex flex-col gap-5 max-w-5xl mx-auto font-sans text-slate-900">

      {/* Header */}
      <div className="border-b border-slate-100 pb-4">
        <div className="flex items-center gap-2 mb-1">
          <Receipt className="w-4 h-4 text-blue-600" />
          <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">NGO Admin · Fund Release</span>
        </div>
        <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">
          Fund Disbursement Request
        </h1>
        <p className="text-xs text-slate-500 mt-0.5">
          Upload a vendor quotation and purchase receipt. Gemini AI will cross-check them before releasing escrow funds.
        </p>
      </div>

      {/* Info notice */}
      <div className="flex items-start gap-3 p-4 bg-blue-50 border border-blue-200 rounded-xl">
        <Info className="w-4 h-4 text-blue-600 mt-0.5 shrink-0" />
        <p className="text-xs text-blue-800 font-medium leading-relaxed">
          <strong>How it works:</strong> The NGO Admin submits a vendor quotation alongside the physical receipt after purchase. Gemini AI autonomously cross-checks both documents. On a MATCH, funds are released automatically. On a MISMATCH, the request is locked and escalated to the Super-Admin for manual review.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
        
        {/* Left Column: Selector & Balances */}
        <div className="p-5 rounded-2xl bg-white border border-blue-200 shadow-sm flex flex-col gap-4">
          <h2 className="font-extrabold text-xs uppercase tracking-wider text-slate-800 border-b border-slate-100 pb-2 mb-1">
            Campaign Escrow Details
          </h2>

          {/* Campaign selector */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Campaign</label>
            <select
              value={selectedCampaignId}
              onChange={(e) => setSelectedCampaignId(e.target.value)}
              className="w-full text-slate-900 bg-white border border-blue-200 rounded-xl px-3 py-2 text-xs focus:outline-none"
            >
              {liveCampaigns.map((c) => (
                <option key={c.id} value={c.id}>{c.title}</option>
              ))}
            </select>
          </div>

          {/* Dynamic Balance Breakdown Card */}
          {selectedCampaign && (
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col gap-3 font-semibold">
              <div className="flex items-center justify-between">
                <span className="text-[9px] text-slate-400 uppercase tracking-wider font-extrabold">Available Disburse Amount</span>
                <span className="text-sm font-black text-blue-700">
                  RM {campaignBalances.availableDisburse.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-3 pt-2 border-t border-slate-200">
                <div className="flex flex-col gap-0.5">
                  <span className="text-[9px] text-slate-400 uppercase tracking-wider font-extrabold">Escrow Wallet (Online)</span>
                  <span className="text-xs font-black text-slate-700">
                    RM {campaignBalances.remainingOnline.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                  </span>
                </div>
                <div className="flex flex-col gap-0.5">
                  <span className="text-[9px] text-slate-400 uppercase tracking-wider font-extrabold">Offline Cash (Liability)</span>
                  <span className="text-xs font-black text-amber-700">
                    RM {campaignBalances.remainingOffline.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Purpose */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Purpose / Description</label>
            <input
              type="text"
              value={purpose}
              onChange={(e) => setPurpose(e.target.value)}
              className="px-3.5 py-2 rounded-xl border border-blue-200 bg-white text-xs focus:outline-none focus:border-blue-500 text-slate-900"
              placeholder="e.g. Purchase of HDPE pipes from Borneo Build Supplies"
            />
          </div>

          {/* Requested Invoice Amount */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Requested Invoice Amount (RM)</label>
            <input
              type="number"
              required
              value={requestAmount}
              onChange={(e) => setRequestAmount(Math.max(0, Number(e.target.value)))}
              placeholder="e.g. 10000"
              className="w-full px-3.5 py-2.5 rounded-xl border border-blue-200 bg-white text-xs focus:outline-none focus:border-blue-500 text-slate-900 font-bold"
            />
            {requestAmount > campaignBalances.availableDisburse && (
              <div className="flex items-center gap-1.5 p-3 rounded-xl bg-rose-50 border border-rose-200 text-[10px] text-rose-800 font-bold uppercase tracking-wider mt-1">
                <AlertTriangle className="w-4 h-4 shrink-0 text-rose-600" />
                <span>Amount exceeds available campaign disburse balance!</span>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Dynamic audit workflow step */}
        <div className="w-full">
          <AnimatePresence mode="wait">

            {/* ── IDLE: Upload ────────────────────────────────── */}
            {auditStep === "idle" && (
              <motion.div
                key="upload"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="flex flex-col gap-5"
              >
                <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm flex flex-col gap-4">
                  <h2 className="font-extrabold text-xs uppercase tracking-wider text-slate-800 border-b border-slate-100 pb-2 mb-1">
                    Upload Verification Scans
                  </h2>

                  {/* Quotation upload */}
                  <div className="flex flex-col gap-1.5">
                    <div className="flex items-center gap-1.5">
                      <span className="w-5 h-5 rounded-full bg-blue-600 text-white flex items-center justify-center text-[9px] font-bold shrink-0">1</span>
                      <span className="text-[10px] font-bold text-slate-800 uppercase tracking-wider">Upload Vendor Quotation</span>
                    </div>
                    <div className="border border-dashed border-slate-300 rounded-xl p-4 flex flex-col items-center gap-1.5 bg-slate-50 hover:bg-blue-50/30 hover:border-blue-300 transition-colors relative group cursor-pointer text-center">
                      <input
                        type="file"
                        accept=".pdf,image/*,.xlsx"
                        onChange={(e) => { if (e.target.files?.[0]) setQuotationFile(e.target.files[0]); }}
                        className="absolute inset-0 opacity-0 cursor-pointer"
                      />
                      <Upload className="w-4 h-4 text-slate-400 group-hover:text-blue-500 transition-colors" />
                      <span className="text-[11px] font-semibold text-slate-605 truncate max-w-full">
                        {quotationFile
                          ? <span className="text-blue-600 font-bold">{quotationFile.name}</span>
                          : "Select or drop quotation document"}
                      </span>
                    </div>
                  </div>

                  {/* Receipt upload */}
                  <div className="flex flex-col gap-1.5">
                    <div className="flex items-center gap-1.5">
                      <span className="w-5 h-5 rounded-full bg-blue-600 text-white flex items-center justify-center text-[9px] font-bold shrink-0">2</span>
                      <span className="text-[10px] font-bold text-slate-800 uppercase tracking-wider">Upload Purchase Receipt</span>
                    </div>
                    <div className="border border-dashed border-slate-300 rounded-xl p-4 flex flex-col items-center gap-1.5 bg-slate-50 hover:bg-blue-50/30 hover:border-blue-300 transition-colors relative group cursor-pointer text-center">
                      <input
                        type="file"
                        accept=".pdf,image/*"
                        onChange={(e) => { if (e.target.files?.[0]) setReceiptFile(e.target.files[0]); }}
                        className="absolute inset-0 opacity-0 cursor-pointer"
                      />
                      <Upload className="w-4 h-4 text-slate-400 group-hover:text-blue-500 transition-colors" />
                      <span className="text-[11px] font-semibold text-slate-605 truncate max-w-full">
                        {receiptFile
                          ? <span className="text-blue-600 font-bold">{receiptFile.name}</span>
                          : "Select or drop receipt scan"}
                      </span>
                    </div>
                  </div>

                  {/* Sample helper */}
                  {!quotationFile && (
                    <button
                      type="button"
                      onClick={loadSampleFiles}
                      className="w-full py-2 bg-slate-50 border border-slate-200 text-slate-700 font-bold rounded-xl text-[10px] uppercase tracking-wider transition-colors hover:bg-blue-50 hover:border-blue-200 hover:text-blue-700"
                    >
                      Load Sample Documents (Demo)
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={handleRunAudit}
                    disabled={!quotationFile || !receiptFile || requestAmount <= 0 || requestAmount > campaignBalances.availableDisburse}
                    className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs uppercase tracking-wider shadow-md shadow-blue-500/20 transition-all flex items-center justify-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed mt-1"
                  >
                    <Sparkles className="w-4 h-4" />
                    Submit for AI Audit
                  </button>
                </div>
              </motion.div>
            )}

        {/* ── PROCESSING ──────────────────────────────────── */}
        {auditStep === "processing" && (
          <motion.div
            key="processing"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="p-6 rounded-2xl bg-white border border-blue-200 shadow-sm flex flex-col gap-5"
          >
            <div className="flex items-center gap-2.5 border-b border-slate-100 pb-4">
              <RefreshCw className="w-4 h-4 text-blue-600 animate-spin" />
              <h2 className="text-sm font-bold text-slate-800">Gemini AI Audit Engine Running...</h2>
            </div>
            <div className="flex flex-col gap-4">
              {processingLogs.map((log, idx) => {
                const isDone = idx < processingStep;
                const isActive = idx === processingStep;
                return (
                  <div key={idx} className="flex items-center gap-3">
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 transition-all ${
                      isDone ? "bg-green-500 text-white" : isActive ? "bg-blue-600 text-white animate-pulse" : "bg-slate-100 text-slate-400"
                    }`}>
                      {isDone ? "✓" : isActive ? "⚙" : "○"}
                    </div>
                    <span className={`text-sm ${isActive ? "font-semibold text-slate-900" : isDone ? "text-slate-400 line-through decoration-slate-300" : "text-slate-400"}`}>
                      {log}
                    </span>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* ── RESULT ──────────────────────────────────────── */}
        {auditStep === "result" && (
          <motion.div
            key="result"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col gap-5"
          >
            {/* Scenario toggle */}
            <div className="flex items-center justify-between bg-white rounded-xl p-3 border border-slate-200 shadow-sm">
              <span className="text-xs font-semibold text-slate-600">Demo Scenario</span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setShowMismatch(false)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${!showMismatch ? "bg-green-600 text-white" : "bg-white border border-slate-200 text-slate-500 hover:bg-slate-50"}`}
                >
                  <CheckCircle2 className="w-3.5 h-3.5" /> MATCH
                </button>
                <button
                  onClick={() => setShowMismatch(true)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${showMismatch ? "bg-red-600 text-white" : "bg-white border border-slate-200 text-slate-500 hover:bg-slate-50"}`}
                >
                  <AlertTriangle className="w-3.5 h-3.5" /> MISMATCH
                </button>
              </div>
            </div>

            {/* Result card */}
            <div className={`p-6 rounded-2xl bg-white shadow-xl flex flex-col gap-6 border-2 ${showMismatch ? "border-red-200" : "border-green-200"}`}>
              <div className="flex items-start justify-between border-b border-slate-100 pb-4">
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Audit Result</span>
                  <div className="flex items-center gap-2 mt-0.5">
                    {showMismatch ? (
                      <>
                        <XCircle className="w-5 h-5 text-red-500 shrink-0" />
                        <span className="text-2xl font-black text-red-600">MISMATCH — LOCKED</span>
                      </>
                    ) : (
                      <>
                        <ShieldCheck className="w-5 h-5 text-green-600 shrink-0" />
                        <span className="text-2xl font-black text-green-700">MATCH VERIFIED</span>
                      </>
                    )}
                  </div>
                  {showMismatch && (
                    <p className="text-xs text-red-600 font-medium mt-1">
                      Escalated to Super-Admin for manual override review.
                    </p>
                  )}
                </div>
                <div className="flex flex-col items-end shrink-0">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">AI Confidence</span>
                  <span className={`text-3xl font-black leading-none ${showMismatch ? "text-red-500" : "text-blue-600"}`}>
                    {showMismatch ? "98.6%" : "98.5%"}
                  </span>
                </div>
              </div>

              {/* MATCH cards */}
              {!showMismatch && (
                <div className="flex flex-col gap-4">
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { icon: Building2, label: "Vendor Match" },
                      { icon: BadgeCheck, label: "Amount Match" },
                      { icon: FileCheck, label: "Line Items" },
                    ].map(({ icon: Icon, label }) => (
                      <div key={label} className="p-4 rounded-xl border border-green-200 bg-green-50 flex flex-col gap-1.5">
                        <Icon className="w-5 h-5 text-green-600" />
                        <span className="text-xs font-bold text-slate-800 mt-1">{label}</span>
                        <span className="text-[10px] text-green-700 font-bold uppercase">MATCH</span>
                      </div>
                    ))}
                  </div>

                  {/* Drawdown Allocation breakdown */}
                  <div className="p-5 rounded-xl border border-blue-200 bg-blue-50/50 flex flex-col gap-3 font-semibold">
                    <div className="flex items-center gap-2 border-b border-blue-100 pb-2">
                      <Coins className="w-4 h-4 text-blue-600" />
                      <span className="text-xs font-extrabold text-blue-900 uppercase tracking-wider">Cash-First Drawdown Allocation</span>
                    </div>

                    <div className="flex flex-col gap-1">
                      <span className="text-[9px] text-slate-400 uppercase tracking-widest font-extrabold">Total Disbursing</span>
                      <span className="text-xl font-black text-slate-900">
                        RM {requestAmount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                      </span>
                    </div>

                    {/* Progress visual */}
                    <div className="w-full h-3 rounded-full bg-slate-100 overflow-hidden flex">
                      <div 
                        style={{ width: `${(Math.min(requestAmount, campaignBalances.remainingOffline) / requestAmount) * 100}%` }} 
                        className="bg-amber-500 h-full transition-all"
                      />
                      <div 
                        style={{ width: `${(Math.max(0, requestAmount - campaignBalances.remainingOffline) / requestAmount) * 100}%` }} 
                        className="bg-blue-600 h-full transition-all"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="flex flex-col gap-0.5">
                        <span className="text-[9px] text-slate-450 uppercase tracking-wider font-extrabold">Drawn from Offline Liability</span>
                        <span className="text-sm font-black text-amber-700">
                          RM {Math.min(requestAmount, campaignBalances.remainingOffline).toLocaleString(undefined, { minimumFractionDigits: 2 })}
                        </span>
                        <span className="text-[9px] text-slate-400 font-medium">Exhausts physical cash first</span>
                      </div>
                      <div className="flex flex-col gap-0.5">
                        <span className="text-[9px] text-slate-455 uppercase tracking-wider font-extrabold">Drawn from Escrow (Online)</span>
                        <span className="text-sm font-black text-blue-700">
                          RM {Math.max(0, requestAmount - campaignBalances.remainingOffline).toLocaleString(undefined, { minimumFractionDigits: 2 })}
                        </span>
                        <span className="text-[9px] text-slate-400 font-medium">Transferred from platform escrow</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* MISMATCH table */}
              {showMismatch && (
                <div className="flex flex-col gap-3">
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-red-500" />
                    <span className="text-xs font-bold text-slate-800 uppercase tracking-wider">Discrepancies Detected — Funds Locked</span>
                  </div>
                  <div className="rounded-xl border border-red-200 overflow-hidden">
                    <div className="grid grid-cols-3 bg-red-50 border-b border-red-200 px-4 py-2 text-[10px] font-bold text-red-800 uppercase tracking-wider">
                      <span>Field</span><span>Quotation</span><span>Receipt</span>
                    </div>
                    {discrepancies.map((d, i) => (
                      <div key={i} className={`grid grid-cols-3 px-4 py-3 text-xs font-medium ${i < discrepancies.length - 1 ? "border-b border-red-100" : ""}`}>
                        <span className="font-bold text-slate-700">{d.field}</span>
                        <span className="text-slate-600">{d.quotationValue}</span>
                        <span className="text-red-600 font-bold">{d.receiptValue}</span>
                      </div>
                    ))}
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    This request has been locked and a notification sent to the Super-Admin. No funds will be released until a human override is recorded.
                  </p>
                </div>
              )}

              {/* Actions */}
              <div className="border-t border-slate-100 pt-5 flex flex-col gap-3">
                {!showMismatch && (
                  <div className="flex gap-3">
                    <button
                      onClick={() => {
                        releaseCampaignFunds(selectedCampaignId, requestAmount, purpose);
                        alert(`Disbursement of RM ${requestAmount.toLocaleString(undefined, { minimumFractionDigits: 2 })} approved. Drawdown rules applied:\n- Offline Cash: RM ${Math.min(requestAmount, campaignBalances.remainingOffline).toLocaleString()}\n- Platform Escrow: RM ${Math.max(0, requestAmount - campaignBalances.remainingOffline).toLocaleString()}`);
                        setAuditStep("idle");
                        setQuotationFile(null);
                        setReceiptFile(null);
                        setShowMismatch(false);
                      }}
                      className="flex-1 py-3 bg-green-600 hover:bg-green-700 text-white rounded-xl text-xs font-bold shadow-md transition-all uppercase tracking-wider"
                    >
                      Release Fund
                    </button>
                  </div>
                )}
                {showMismatch && (
                  <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-800 font-medium">
                    ⚠ A Super-Admin must log in to the Admin Dashboard to review and override this locked disbursement.
                  </div>
                )}
                <button
                  onClick={() => router.push("/impact")}
                  className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold shadow-md shadow-blue-500/20 transition-all flex items-center justify-center gap-2 uppercase tracking-wider group"
                >
                  <span>View Public Impact Ledger</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </button>
                <button
                  onClick={() => { setAuditStep("idle"); setQuotationFile(null); setReceiptFile(null); setShowMismatch(false); }}
                  className="w-full py-2 text-xs font-bold text-slate-400 hover:text-slate-700 transition-colors uppercase tracking-wider"
                >
                  Submit Another Request
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
