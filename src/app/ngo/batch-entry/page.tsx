"use client";

import React, { useState, useMemo } from "react";
import { useMockData, Campaign } from "@/context/MockDataContext";
import { 
  Coins, 
  Plus, 
  Trash2, 
  Upload, 
  Sparkles, 
  RefreshCw, 
  CheckCircle2, 
  XCircle, 
  AlertCircle,
  Info
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface BatchRow {
  donorName: string;
  amount: string;
  date: string;
  receiptName: string;
}

export default function NgoBatchEntryPage() {
  const { campaigns, addOfflineCashBatch } = useMockData();
  const [selectedCampaignId, setSelectedCampaignId] = useState("");
  const [showSyncModal, setShowSyncModal] = useState(false);

  const liveCampaigns = useMemo(() => {
    return campaigns.filter(c => c.status === "LIVE");
  }, [campaigns]);

  const selectedCampaign = useMemo(() => {
    return campaigns.find(c => c.id === selectedCampaignId);
  }, [campaigns, selectedCampaignId]);

  const campaignStats = useMemo(() => {
    if (!selectedCampaign) return null;
    const totalOffline = selectedCampaign.donationList
      .filter(d => d.channel === "OFFLINE_CASH")
      .reduce((sum, d) => sum + d.amount, 0);
    const totalOnline = selectedCampaign.raisedAmount - totalOffline;
    const offlinePercentage = selectedCampaign.raisedAmount > 0 
      ? (totalOffline / selectedCampaign.raisedAmount) * 100 
      : 0;
    const onlinePercentage = selectedCampaign.raisedAmount > 0 
      ? (totalOnline / selectedCampaign.raisedAmount) * 100 
      : 0;
    return {
      totalRaised: selectedCampaign.raisedAmount,
      totalOffline,
      totalOnline,
      offlinePercentage,
      onlinePercentage
    };
  }, [selectedCampaign]);

  // Table rows state
  const [rows, setRows] = useState<BatchRow[]>([
    { donorName: "", amount: "", date: "", receiptName: "" }
  ]);

  const handleAddRow = () => {
    setRows(prev => [...prev, { donorName: "", amount: "", date: "", receiptName: "" }]);
  };

  const handleRemoveRow = (idx: number) => {
    if (rows.length === 1) return;
    setRows(prev => prev.filter((_, i) => i !== idx));
  };

  const handleRowChange = (idx: number, field: keyof BatchRow, val: string) => {
    setRows(prev => {
      const updated = [...prev];
      updated[idx] = { ...updated[idx], [field]: val };
      return updated;
    });
  };

  // Preset loading for demo
  const loadPresetData = () => {
    setRows([
      { donorName: "Ahmad Zaki", amount: "150", date: "2026-06-11", receiptName: "rcpt_cash_001.jpg" },
      { donorName: "Chong Wei", amount: "500", date: "2026-06-11", receiptName: "rcpt_cash_002.jpg" },
      { donorName: "Siti Aminah", amount: "250", date: "2025-06-11", receiptName: "rcpt_cash_003.jpg" } // Will trigger receipt date mismatch
    ]);
  };

  // Sync state
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncStatus, setSyncStatus] = useState<"idle" | "processing" | "success" | "error">("idle");
  const [syncErrors, setSyncErrors] = useState<string[]>([]);
  const [syncRowIndex, setSyncRowIndex] = useState(-1);

  const handleSyncSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCampaignId) {
      alert("Please select a campaign first.");
      return;
    }
    
    // Validate empty rows
    const filledRows = rows.filter(r => r.donorName || r.amount);
    if (filledRows.length === 0) {
      alert("Please enter at least one donation record.");
      return;
    }

    setIsSyncing(true);
    setSyncStatus("processing");
    setShowSyncModal(true);
    setSyncErrors([]);

    // Simulating row-by-row AI OCR validation checks
    for (let i = 0; i < filledRows.length; i++) {
      setSyncRowIndex(i);
      await new Promise(resolve => setTimeout(resolve, 800));
    }

    // Call context handler
    const payload = filledRows.map(r => ({
      donorName: r.donorName,
      amount: Number(r.amount),
      date: r.date,
      receiptName: r.receiptName || "batch_upload.jpg"
    }));

    const result = await addOfflineCashBatch(selectedCampaignId, payload);

    setIsSyncing(false);
    setSyncRowIndex(-1);

    if (result.success) {
      setSyncStatus("success");
      setRows([{ donorName: "", amount: "", date: "", receiptName: "" }]);
    } else {
      setSyncStatus("error");
      setSyncErrors(result.errors);
    }
  };

  return (
    <div className="p-6 md:p-10 flex flex-col gap-8 max-w-6xl mx-auto font-sans text-slate-900">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-6">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight">Batch Cash Entry</h1>
          <p className="text-sm text-slate-500">
            Log cash and field event donations post-event with row-by-row receipt verification.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* Table Form Column (Col span 2) */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          <div className="p-6 rounded-2xl bg-white border border-blue-200 shadow-sm flex flex-col gap-6">
            
            <form onSubmit={handleSyncSubmit} className="flex flex-col gap-6">
              
              {/* Campaign Selector */}
              <div className="flex flex-col gap-1.5 max-w-md">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                  Select Active Campaign
                </label>
                <select
                  required
                  value={selectedCampaignId}
                  onChange={(e) => setSelectedCampaignId(e.target.value)}
                  className="px-3.5 py-2.5 rounded-xl border border-blue-200 bg-white text-xs focus:outline-none focus:border-blue-500 text-slate-900"
                >
                  <option value="" className="text-slate-900">-- Choose Campaign --</option>
                  {liveCampaigns.map(c => (
                    <option key={c.id} value={c.id} className="text-slate-900">{c.title}</option>
                  ))}
                </select>
              </div>

              {/* SpreadSheet Table */}
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                  <span className="text-xs font-bold text-slate-550 uppercase tracking-wider">
                    Donation Records Batch List
                  </span>
                  
                  <button
                    type="button"
                    onClick={loadPresetData}
                    className="text-[10px] font-bold text-white bg-blue-600 hover:bg-blue-700 px-3 py-1.5 rounded-xl uppercase tracking-wider transition-colors shadow-sm"
                  >
                    Load Mock Event Data
                  </button>
                </div>

                {/* Table Header */}
                <div className="hidden md:grid grid-cols-12 gap-3 text-[10px] font-bold text-slate-400 uppercase tracking-widest px-2.5">
                  <div className="col-span-3">Donor Name</div>
                  <div className="col-span-2">Amount (RM)</div>
                  <div className="col-span-3">Receipt Date</div>
                  <div className="col-span-3">Receipt Scan</div>
                  <div className="col-span-1 text-center">Action</div>
                </div>

                {/* Table Rows */}
                <div className="flex flex-col gap-3">
                  {rows.map((row, idx) => (
                    <div 
                      key={idx}
                      className={`grid grid-cols-1 md:grid-cols-12 gap-3 p-2.5 border rounded-xl items-center transition-colors ${
                        isSyncing && syncRowIndex === idx
                          ? "border-blue-500 bg-blue-50"
                          : "border-blue-100 bg-blue-50/5"
                      }`}
                    >
                      {/* Name input */}
                      <div className="col-span-3">
                        <input
                          type="text"
                          required
                          value={row.donorName}
                          onChange={(e) => handleRowChange(idx, "donorName", e.target.value)}
                          placeholder="Donor Full Name"
                          className="w-full px-3 py-1.5 rounded bg-white border border-blue-200 text-xs focus:outline-none focus:border-blue-500 text-slate-900"
                        />
                      </div>

                      {/* Amount input */}
                      <div className="col-span-2">
                        <input
                          type="number"
                          required
                          value={row.amount}
                          onChange={(e) => handleRowChange(idx, "amount", e.target.value)}
                          placeholder="RM 100"
                          className="w-full px-3 py-1.5 rounded bg-white border border-blue-200 text-xs focus:outline-none focus:border-blue-500 font-bold text-slate-900"
                        />
                      </div>

                      {/* Date input */}
                      <div className="col-span-3">
                        <input
                          type="date"
                          required
                          value={row.date}
                          onChange={(e) => handleRowChange(idx, "date", e.target.value)}
                          className="w-full px-3 py-1.5 rounded bg-white border border-blue-200 text-xs focus:outline-none focus:border-blue-500 text-slate-900"
                        />
                      </div>

                      {/* Receipt attachment file */}
                      <div className="col-span-3">
                        <div className="border border-dashed border-blue-200 rounded bg-white p-1.5 flex items-center justify-center gap-1.5 relative hover:border-blue-400 cursor-pointer text-slate-500">
                          <Upload className="w-3.5 h-3.5" />
                          <span className="text-[10px] truncate max-w-[100px]">
                            {row.receiptName ? row.receiptName : "Attach Scan"}
                          </span>
                          <input
                            type="file"
                            accept="image/*,.pdf"
                            onChange={(e) => {
                              if (e.target.files && e.target.files[0]) {
                                handleRowChange(idx, "receiptName", e.target.files[0].name);
                              }
                            }}
                            className="absolute inset-0 opacity-0 cursor-pointer"
                          />
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="col-span-1 text-center">
                        <button
                          type="button"
                          disabled={rows.length === 1}
                          onClick={() => handleRemoveRow(idx)}
                          className="p-2 hover:bg-red-50 hover:text-red-500 rounded text-slate-400 transition-colors disabled:opacity-30"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action triggers */}
              <div className="flex items-center justify-between border-t border-blue-100 pt-4">
                <button
                  type="button"
                  onClick={handleAddRow}
                  className="flex items-center gap-1.5 px-4 py-2 border border-blue-200 bg-white hover:bg-blue-50/50 text-slate-700 rounded-xl text-xs font-bold transition-all uppercase tracking-wider"
                >
                  <Plus className="w-4 h-4" />
                  Add Receipt Row
                </button>

                <button
                  type="submit"
                  disabled={isSyncing}
                  className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-2.5 rounded-xl text-xs shadow-md shadow-blue-500/10 transition-all uppercase tracking-wider flex items-center gap-2"
                >
                  {isSyncing ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      <span>OCR checking ledger rows...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4" />
                      <span>Sync Cash Pledges</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Right Column: Fund Breakdown & Liability (Col span 1) */}
        <div className="flex flex-col gap-6">
          {selectedCampaign && campaignStats ? (
            <div className="p-6 rounded-2xl bg-white border border-blue-200 shadow-sm flex flex-col gap-4">
              <h2 className="font-extrabold text-xs uppercase tracking-wider text-slate-400 flex items-center gap-2 pb-2 border-b border-slate-100">
                <Coins className="w-4 h-4 text-blue-500" />
                Fund Breakdown & Liability
              </h2>
              
              <div className="flex flex-col gap-1">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Total Collected Funds</span>
                <span className="text-2xl font-black text-slate-900">
                  RM {campaignStats.totalRaised.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </span>
              </div>

              {/* Progress Bar Split */}
              <div className="w-full h-3 rounded-full bg-slate-100 overflow-hidden flex">
                <div 
                  style={{ width: `${campaignStats.onlinePercentage}%` }} 
                  className="bg-blue-600 h-full transition-all duration-500"
                  title={`Platform Donations: ${campaignStats.onlinePercentage.toFixed(1)}%`}
                />
                <div 
                  style={{ width: `${campaignStats.offlinePercentage}%` }} 
                  className="bg-amber-500 h-full transition-all duration-500"
                  title={`Offline Cash Liability: ${campaignStats.offlinePercentage.toFixed(1)}%`}
                />
              </div>

              {/* Legend & Amounts */}
              <div className="grid grid-cols-2 gap-4 mt-1">
                <div className="flex flex-col gap-0.5">
                  <div className="flex items-center gap-1.5">
                    <div className="w-2 h-2 rounded bg-blue-600 shrink-0" />
                    <span className="text-[9px] font-bold text-slate-500 uppercase tracking-wider">Platform</span>
                  </div>
                  <span className="text-xs font-extrabold text-slate-800">
                    RM {campaignStats.totalOnline.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                  </span>
                  <span className="text-[9px] text-slate-400 font-semibold uppercase">
                    {campaignStats.onlinePercentage.toFixed(1)}% Escrow
                  </span>
                </div>

                <div className="flex flex-col gap-0.5">
                  <div className="flex items-center gap-1.5">
                    <div className="w-2 h-2 rounded bg-amber-500 shrink-0" />
                    <span className="text-[9px] font-bold text-slate-500 uppercase tracking-wider">Offline Cash</span>
                  </div>
                  <span className="text-xs font-extrabold text-slate-800">
                    RM {campaignStats.totalOffline.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                  </span>
                  <span className="text-[9px] text-amber-600 font-bold uppercase">
                    {campaignStats.offlinePercentage.toFixed(1)}% Liability
                  </span>
                </div>
              </div>

              <div className="bg-amber-50/70 p-3.5 rounded-xl border border-amber-200/50 text-[10px] text-slate-700 leading-relaxed font-semibold">
                <span className="text-amber-700 font-bold block mb-0.5">🛡️ Offline Cash Liability Protocol</span>
                Offline cash batch entries are logged as physical cash liabilities. Under the Cash-First Drawdown protocol, future disbursements will draw from this offline liability first before releasing any digital escrow funds.
              </div>
            </div>
          ) : (
            <div className="p-6 rounded-2xl bg-white border border-blue-100 shadow-sm flex flex-col items-center justify-center text-center p-8 min-h-[200px] text-slate-400 gap-3">
              <Info className="w-8 h-8 text-blue-500/70" />
              <p className="text-xs font-medium">
                Select an active campaign on the left to load escrow fund breakdown and offline liability diagnostics.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* ── Event Cash Sync Monitor Modal ───────────────── */}
      <AnimatePresence>
        {showSyncModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/45 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn"
          >
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-md w-full p-6 flex flex-col gap-5"
            >
              <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                <Coins className="w-5 h-5 text-blue-600" />
                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Sync Action</span>
                  <h3 className="text-sm font-black text-slate-900">Event Cash Sync Monitor</h3>
                </div>
              </div>

              <div className="min-h-[160px] flex flex-col justify-center">
                {syncStatus === "processing" && (
                  <div className="flex flex-col items-center justify-center gap-4 text-center">
                    <RefreshCw className="w-10 h-10 text-blue-600 animate-spin" />
                    <div>
                      <span className="text-xs font-bold text-blue-600 animate-pulse uppercase tracking-wider block">
                        AI OCR Check Running
                      </span>
                      <p className="text-sm font-black text-slate-900 mt-1">
                        Row {syncRowIndex + 1} of {rows.filter(r => r.donorName || r.amount).length}
                      </p>
                      <p className="text-xs text-slate-500 mt-0.5">Validating physical receipt scans...</p>
                    </div>
                  </div>
                )}

                {syncStatus === "success" && (
                  <div className="flex flex-col items-center text-center gap-4 text-teal-800">
                    <div className="p-3 bg-teal-50 border border-teal-100 rounded-full text-teal-600">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <div>
                      <span className="text-sm font-extrabold text-teal-800 uppercase tracking-wider block">Sync Completed Successfully</span>
                      <p className="text-xs text-slate-500 mt-1.5 leading-relaxed font-semibold">
                        All cash pledges have been successfully verified and added. The campaign's Fund Breakdown and Offline cash liability have been updated.
                      </p>
                    </div>
                  </div>
                )}

                {syncStatus === "error" && (
                  <div className="flex flex-col gap-3 text-rose-800">
                    <div className="flex items-center gap-2 border-b border-rose-100 pb-2">
                      <XCircle className="w-5 h-5 text-rose-600 shrink-0" />
                      <span className="text-xs font-bold uppercase tracking-wider">OCR Sync Validation Mismatches</span>
                    </div>
                    <div className="flex flex-col gap-2 max-h-48 overflow-y-auto pr-1">
                      {syncErrors.map((err, errIdx) => (
                        <div key={errIdx} className="flex items-start gap-2 text-xs text-slate-700 bg-rose-50/50 p-2.5 rounded-xl border border-rose-100/60 font-semibold font-sans">
                          <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                          <span>{err}</span>
                        </div>
                      ))}
                    </div>
                    <p className="text-[10px] text-slate-500 leading-normal border-t border-rose-100 pt-2 font-medium">
                      All row entries are atomic. Fix the receipt date/amount inconsistencies and re-submit.
                    </p>
                  </div>
                )}
              </div>

              {/* Confirm / Action button */}
              <div className="border-t border-slate-100 pt-4 flex gap-3">
                {syncStatus === "processing" ? (
                  <button
                    disabled
                    className="w-full py-3 bg-slate-100 border border-slate-200 text-slate-400 rounded-xl text-xs font-bold uppercase tracking-wider cursor-not-allowed"
                  >
                    Processing...
                  </button>
                ) : syncStatus === "success" ? (
                  <button
                    onClick={() => {
                      setShowSyncModal(false);
                      setSyncStatus("idle");
                    }}
                    className="w-full py-3 bg-green-600 hover:bg-green-700 text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-all shadow-md shadow-green-500/10 cursor-pointer"
                  >
                    Confirm &amp; Done
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      setShowSyncModal(false);
                    }}
                    className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-all shadow-md shadow-blue-500/10 cursor-pointer"
                  >
                    Close &amp; Fix Errors
                  </button>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
