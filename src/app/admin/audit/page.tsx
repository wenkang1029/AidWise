"use client";

import React, { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { useMockData } from "@/context/MockDataContext";
import {
  AlertTriangle,
  ShieldCheck,
  ArrowRight,
  CheckCircle2,
  XCircle,
  FileText,
  Building2,
  BadgeCheck,
  ArrowLeft,
  Shield,
  Search
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

export default function AdminAuditOverridePage() {
  const router = useRouter();
  const { disbursementRequests, campaigns, overrideDisbursementRequest } = useMockData();

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedAudit, setSelectedAudit] = useState<any>(null);
  const [justification, setJustification] = useState("");
  const [overrideStatus, setOverrideStatus] = useState<"idle" | "approved" | "rejected">("idle");

  // Local state for mock static reviews
  const [mockAudits, setMockAudits] = useState([
    {
      id: "mock-audit-2",
      campaignTitle: "Mobile Clinic Supplies for B40 Families",
      ngoName: "Yayasan Harapan",
      vendorName: "Klinik Central Pharmacy",
      purpose: "Medical diagnostic tools and glucose monitors",
      amount: 4500,
      geminiConfidence: 0.971,
      status: "APPROVED" as const,
      geminiStatus: "MISMATCH" as const,
      discrepancies: [
        { field: "Vendor Name", quotationValue: "Central Pharmacy", receiptValue: "Klinik Central Pharmacy" },
        { field: "Total Amount", quotationValue: "RM 4,200.00", receiptValue: "RM 4,500.00" }
      ],
      justification: "Difference in trading name verified. Price mismatch accounted for due to emergency shipping fees."
    },
    {
      id: "mock-audit-3",
      campaignTitle: "Digital Literacy Kits for B40 Schools",
      ngoName: "MERCY Malaysia",
      vendorName: "Tech-Max Supplies",
      purpose: "Procurement of educational tablets",
      amount: 8500,
      geminiConfidence: 0.982,
      status: "APPROVED" as const,
      geminiStatus: "MATCH" as const,
      discrepancies: []
    }
  ]);

  // Combine dynamic context disbursement requests with mock audits
  const allAudits = useMemo(() => {
    // 1. Get dynamic mismatched disbursement requests from context
    const dynamicMismatches = disbursementRequests
      .filter((r) => r.geminiStatus === "MISMATCH" || r.status === "LOCKED")
      .map((r) => {
        const campaign = campaigns.find((c) => c.id === r.campaignId);
        return {
          id: r.id,
          campaignTitle: campaign ? campaign.title : "Community Escrow Campaign",
          ngoName: "Helping Hands Foundation",
          vendorName: "Borneo Build Supply Corp",
          purpose: r.purpose,
          amount: r.amount,
          geminiConfidence: r.geminiConfidence || 0.986,
          status: r.status === "APPROVED" ? ("APPROVED" as const) : ("FLAGGED" as const),
          geminiStatus: r.geminiStatus || ("MISMATCH" as const),
          discrepancies: r.geminiDiscrepancies || [
            { field: "Vendor Name", quotationValue: "Borneo Build Supplies", receiptValue: "Borneo Build Supply Corp" },
            { field: "Total Amount", quotationValue: `RM ${r.amount.toFixed(2)}`, receiptValue: `RM ${(r.amount + 400).toFixed(2)}` }
          ],
          isContext: true
        };
      });

    // 2. Base demo flagged audit if no dynamic one exists
    const demoFlaggedAudit = {
      id: "req-demo-locked-1",
      campaignTitle: "Clean Water Infrastructure in Rural Sabah",
      ngoName: "Helping Hands Foundation",
      vendorName: "Borneo Build Supply Corp",
      purpose: "Purchase of HDPE pipes and water distribution pumps",
      amount: 10400,
      geminiConfidence: 0.986,
      status: "FLAGGED" as const,
      geminiStatus: "MISMATCH" as const,
      discrepancies: [
        { field: "Vendor Name", quotationValue: "Borneo Build Supplies", receiptValue: "Borneo Build Supply Corp" },
        { field: "HDPE Pipes Quantity", quotationValue: "50 units @ RM 200", receiptValue: "45 units @ RM 220" },
        { field: "Total Amount", quotationValue: "RM 10,000.00", receiptValue: "RM 10,400.00" }
      ],
      isDemo: true
    };

    // If dynamic matches are empty, insert the demo flagged audit at the front
    const activeFlagged = dynamicMismatches.length > 0 ? dynamicMismatches : [demoFlaggedAudit];

    return [...activeFlagged, ...mockAudits];
  }, [disbursementRequests, campaigns, mockAudits]);

  // Filter list by search query
  const filteredAudits = useMemo(() => {
    if (!searchQuery.trim()) return allAudits;
    return allAudits.filter(
      (a) =>
        a.campaignTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
        a.ngoName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        a.vendorName.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [allAudits, searchQuery]);

  const handleOpenReview = (audit: any) => {
    setSelectedAudit(audit);
    setJustification("");
    setOverrideStatus("idle");
  };

  const handleApproveOverride = () => {
    if (!justification.trim()) {
      alert("Please enter a written override justification.");
      return;
    }

    if (selectedAudit.isContext) {
      // Approve dynamic context item
      overrideDisbursementRequest(selectedAudit.id, justification);
    } else if (selectedAudit.isDemo) {
      // Simulate demo approve by updating mock status locally in list
      setMockAudits((prev) => [
        {
          id: selectedAudit.id,
          campaignTitle: selectedAudit.campaignTitle,
          ngoName: selectedAudit.ngoName,
          vendorName: selectedAudit.vendorName,
          purpose: selectedAudit.purpose,
          amount: selectedAudit.amount,
          geminiConfidence: selectedAudit.geminiConfidence,
          status: "APPROVED" as const,
          geminiStatus: selectedAudit.geminiStatus,
          discrepancies: selectedAudit.discrepancies,
          justification: justification
        },
        ...prev
      ]);
    }

    setOverrideStatus("approved");
  };

  const handleRejectOverride = () => {
    setOverrideStatus("rejected");
  };

  const handleCloseModal = () => {
    setSelectedAudit(null);
    setOverrideStatus("idle");
  };

  return (
    <div className="p-6 md:p-10 flex flex-col gap-8 max-w-5xl mx-auto font-sans text-slate-900 relative">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-slate-100 pb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <AlertTriangle className="w-5 h-5 text-amber-500" />
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Super-Admin Override Workspace</span>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight bg-gradient-to-r from-slate-900 to-purple-900 bg-clip-text text-transparent">
            Override Flagged Audits
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Audit automatic spend mismatches flagged by Gemini and verify invoice documentation anomalies.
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

      {/* Audits Log Panel */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden flex flex-col">
        {/* Search bar */}
        <div className="p-4 border-b border-slate-200 bg-slate-50 flex items-center justify-between gap-4">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search by NGO or campaign title..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 pr-4 py-2 w-full text-xs font-semibold rounded-lg border border-slate-200 bg-white placeholder-slate-400 text-slate-800 focus:outline-none focus:border-purple-500"
            />
          </div>
          <span className="text-[10px] font-bold text-slate-450 uppercase tracking-wider">
            {filteredAudits.length} entries recorded
          </span>
        </div>

        {/* Audits List Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs font-medium">
            <thead>
              <tr className="bg-slate-50 text-[10px] font-bold text-slate-400 uppercase tracking-wider border-b border-slate-200">
                <th className="px-6 py-4">Campaign & NGO</th>
                <th className="px-6 py-4">Vendor Name</th>
                <th className="px-6 py-4">Amount Claimed</th>
                <th className="px-6 py-4">AI Score</th>
                <th className="px-6 py-4">Audit Status</th>
                <th className="px-6 py-4 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredAudits.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4 max-w-xs">
                    <div className="flex flex-col">
                      <span className="font-bold text-slate-900 truncate">{item.campaignTitle}</span>
                      <span className="text-[10px] text-slate-450 font-bold uppercase tracking-wide mt-0.5">{item.ngoName}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-slate-600">{item.vendorName}</td>
                  <td className="px-6 py-4 font-bold text-slate-900">RM {item.amount.toLocaleString()}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-0.5 rounded font-mono text-[10px] font-bold ${
                      item.geminiStatus === "MISMATCH" ? "bg-rose-50 text-rose-700" : "bg-teal-50 text-teal-700"
                    }`}>
                      {(item.geminiConfidence * 100).toFixed(1)}% {item.geminiStatus}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-1 rounded-md text-[9px] font-extrabold uppercase tracking-wide border ${
                      item.status === "APPROVED" ? "bg-teal-50 border-teal-200 text-teal-700" : "bg-rose-50 border-rose-200 text-rose-700"
                    }`}>
                      {item.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <button
                      onClick={() => handleOpenReview(item)}
                      className={`px-3.5 py-2 font-bold rounded-xl text-[10px] uppercase tracking-wider transition-colors shadow-sm ${
                        item.status === "FLAGGED"
                          ? "bg-rose-600 hover:bg-rose-700 text-white"
                          : "bg-slate-105 hover:bg-slate-150 text-slate-700 border border-slate-200"
                      }`}
                    >
                      {item.status === "FLAGGED" ? "Review Audit" : "View Details"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Flagged Audit Modal Dialog */}
      <AnimatePresence>
        {selectedAudit && (
          <div className="fixed inset-0 z-45 flex items-center justify-center p-4">
            {/* Dark background overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm"
              onClick={handleCloseModal}
            />

            {/* Modal Body */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 15 }}
              transition={{ type: "spring", damping: 25 }}
              className="relative bg-white rounded-2xl border border-slate-200 shadow-2xl w-full max-w-xl p-6 md:p-8 flex flex-col gap-5 text-xs font-semibold z-50 overflow-y-auto max-h-[90vh] no-scrollbar"
            >
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <h3 className="text-lg font-extrabold text-slate-950 flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-rose-600 shrink-0" />
                  Audit Verification Override Desk
                </h3>
                <button
                  onClick={handleCloseModal}
                  className="text-slate-400 hover:text-slate-650 p-1"
                >
                  <XCircle className="w-5 h-5" />
                </button>
              </div>

              <AnimatePresence mode="wait">
                {overrideStatus === "idle" && (
                  <motion.div
                    key="modal-form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col gap-5"
                  >
                    {/* Invoice detail blocks */}
                    <div className="border border-slate-200 rounded-xl p-4 bg-slate-50 flex flex-col gap-4">
                      <div className="flex justify-between border-b border-slate-100 pb-3">
                        <div>
                          <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Target Campaign</span>
                          <h4 className="text-sm font-bold text-slate-900 mt-0.5">{selectedAudit.campaignTitle}</h4>
                          <span className="text-[10px] text-slate-450 font-medium block mt-0.5">Purpose: {selectedAudit.purpose}</span>
                        </div>
                        <div className="text-right shrink-0">
                          <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Amount Claimed</span>
                          <span className="text-lg font-black text-slate-900 block mt-0.5">RM {selectedAudit.amount.toLocaleString()}</span>
                        </div>
                      </div>

                      {/* Gemini Status block */}
                      <div className={`flex items-start gap-2.5 p-3 rounded-lg border ${
                        selectedAudit.geminiStatus === "MISMATCH" 
                          ? "bg-rose-50 border-rose-200 text-rose-700" 
                          : "bg-teal-50 border-teal-200 text-teal-700"
                      }`}>
                        <XCircle className="w-5 h-5 shrink-0 mt-0.5" />
                        <div>
                          <span className="text-xs font-bold uppercase">Gemini AI Audit Status: {selectedAudit.geminiStatus}</span>
                          <span className="block text-[10px] text-slate-500 font-medium mt-0.5">
                            Confidence score {(selectedAudit.geminiConfidence * 100).toFixed(1)}%. Mismatch validation details loaded below.
                          </span>
                        </div>
                      </div>

                      {/* Discrepancy Table */}
                      {selectedAudit.discrepancies.length > 0 && (
                        <div className="flex flex-col gap-2">
                          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Detected Discrepancies</span>
                          <div className="rounded-lg border border-rose-200 overflow-hidden bg-white">
                            <div className="grid grid-cols-3 bg-rose-50 border-b border-rose-200 px-3 py-1.5 text-[9px] font-bold text-rose-800 uppercase tracking-wider">
                              <span>Field</span><span>Quotation</span><span>Receipt</span>
                            </div>
                            {selectedAudit.discrepancies.map((d: any, idx: number) => (
                              <div key={idx} className="grid grid-cols-3 px-3 py-2 text-[11px] border-b border-slate-100 last:border-none font-medium">
                                <span className="font-bold text-slate-700">{d.field}</span>
                                <span className="text-slate-500">{d.quotationValue}</span>
                                <span className="text-rose-600 font-bold">{d.receiptValue}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Justification Form */}
                    {selectedAudit.status === "FLAGGED" ? (
                      <div className="flex flex-col gap-4">
                        <div className="flex flex-col gap-1">
                          <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                            Override Justification <span className="text-rose-500">*</span>
                          </label>
                          <span className="text-[9px] text-slate-400 font-medium leading-none">
                            State the administrative check details justifying override. This decision is logged immutably.
                          </span>
                        </div>
                        <textarea
                          rows={3}
                          value={justification}
                          onChange={(e) => setJustification(e.target.value)}
                          placeholder="e.g. Minor variation in spelling of trading name. Invoice codes matched against purchase order. Escrow approved."
                          className="px-3 py-2.5 rounded-lg border border-slate-200 bg-white font-medium focus:outline-none focus:border-purple-500 resize-none text-[11px]"
                        />

                        <div className="flex items-center gap-3 pt-2">
                          <button
                            type="button"
                            onClick={handleRejectOverride}
                            className="flex-1 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl uppercase tracking-wider text-[10px] transition-colors"
                          >
                            Reject Disbursement
                          </button>
                          <button
                            type="button"
                            onClick={handleApproveOverride}
                            className="flex-1 py-3 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-xl shadow-md uppercase tracking-wider text-[10px] transition-all"
                          >
                            Override & Approve
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="border border-slate-200 rounded-xl p-4 bg-slate-50 flex flex-col gap-2">
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Logged Override Audit Justification</span>
                        <p className="text-[11px] text-slate-700 leading-relaxed font-semibold">
                          {selectedAudit.justification || "Audit matched automatically. Human override details not required."}
                        </p>
                        <button
                          type="button"
                          onClick={handleCloseModal}
                          className="w-full py-3 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl uppercase tracking-wider text-[10px] transition-colors mt-2"
                        >
                          Close Review Panel
                        </button>
                      </div>
                    )}
                  </motion.div>
                )}

                {overrideStatus === "approved" && (
                  <motion.div
                    key="modal-approved"
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="py-6 flex flex-col items-center text-center gap-5"
                  >
                    <div className="p-3.5 bg-teal-50 border border-teal-200 text-teal-650 rounded-full animate-bounce">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <div>
                      <h4 className="text-lg font-extrabold text-teal-800">Override Authorized</h4>
                      <p className="text-xs text-slate-500 font-medium mt-1 leading-relaxed max-w-sm">
                        Justification record has been immutably logged to the Social Impact Ledger.Escrow release of **RM {selectedAudit.amount.toLocaleString()}** has been dispatched to the NGO bank register.
                      </p>
                    </div>

                    <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 text-left w-full text-[11px] font-medium text-slate-700">
                      <span className="font-bold text-slate-900 block mb-1">Logged Justification:</span>
                      {justification}
                    </div>

                    <div className="flex items-center gap-3 w-full mt-2">
                      <button
                        type="button"
                        onClick={handleCloseModal}
                        className="flex-1 py-3 border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold rounded-xl text-[10px] uppercase tracking-wider transition-colors"
                      >
                        Back to List
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          handleCloseModal();
                          router.push("/impact");
                        }}
                        className="flex-1 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-[10px] uppercase tracking-wider shadow-md transition-all flex items-center justify-center gap-1"
                      >
                        <span>View Ledger</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </motion.div>
                )}

                {overrideStatus === "rejected" && (
                  <motion.div
                    key="modal-rejected"
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="py-6 flex flex-col items-center text-center gap-5"
                  >
                    <div className="p-3.5 bg-rose-50 border border-rose-200 text-rose-600 rounded-full animate-pulse">
                      <XCircle className="w-8 h-8" />
                    </div>
                    <div>
                      <h4 className="text-lg font-extrabold text-rose-800">Escrow Release Rejected</h4>
                      <p className="text-xs text-slate-500 font-medium mt-1 leading-relaxed max-w-sm">
                        Disbursement request has been closed. The NGO workspace has been alerted to review discrepancies and resubmit quotation records.
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={handleCloseModal}
                      className="w-full py-3 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl text-[10px] uppercase tracking-wider transition-colors mt-2"
                    >
                      Back to Table
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
