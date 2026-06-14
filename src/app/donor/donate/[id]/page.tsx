"use client";

import React, { useState, useMemo } from "react";
import { useParams, useRouter } from "next/navigation";
import { useMockData, SubGoal } from "@/context/MockDataContext";
import {
  ArrowLeft,
  Heart,
  CheckCircle,
  ArrowRight,
  FileText,
  Download,
  ShieldCheck,
  Lock,
  Info
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

// Mock donor LHDN data
const MOCK_LHDN = {
  fullName: "Ahmad bin Yusuf",
  icNumber: "850101-14-5567",
  address: "123 Jalan Ampang, 50450 Kuala Lumpur",
};

export default function DonationPage() {
  const params = useParams();
  const router = useRouter();
  const { campaigns, addDonation } = useMockData();

  const campaignId = params.id as string;
  const campaign = useMemo(() => {
    return campaigns.find((c) => c.id === campaignId) || campaigns[0];
  }, [campaigns, campaignId]);

  // Step state: 1 = Amount, 2 = Allocate, 3 = Compliance, 4 = Success
  const [step, setStep] = useState(1);
  const [amount, setAmount] = useState(100);
  const [customAmount, setCustomAmount] = useState("");
  const [subGoals, setSubGoals] = useState<SubGoal[]>([]);

  // Step 1 extras
  const [cp8Checked, setCp8Checked] = useState(false);
  const [lhdn, setLhdn] = useState(MOCK_LHDN);

  // Step 3: compliance consent
  const [consentChecked, setConsentChecked] = useState(false);

  // Mock CP8 receipt modal
  const [showReceiptModal, setShowReceiptModal] = useState(false);

  const totalSteps = 3;

  React.useEffect(() => {
    if (campaign) {
      setSubGoals(campaign.subGoals.map((g) => ({ ...g })));
    }
  }, [campaign]);

  const handleSliderChange = (id: string, newPercent: number) => {
    const goals = [...subGoals];
    const targetIdx = goals.findIndex((g) => g.id === id);
    if (targetIdx === -1) return;

    const oldPercent = goals[targetIdx].percentage;
    const diff = newPercent - oldPercent;
    goals[targetIdx].percentage = newPercent;
    goals[targetIdx].amount = (amount * newPercent) / 100;

    const otherGoals = goals.filter((g) => g.id !== id);
    const sumOthers = otherGoals.reduce((sum, g) => sum + g.percentage, 0);

    if (sumOthers > 0) {
      otherGoals.forEach((g) => {
        const factor = (sumOthers - diff) / sumOthers;
        g.percentage = Math.max(0, Math.round(g.percentage * factor * 10) / 10);
        g.amount = (amount * g.percentage) / 100;
      });
    } else {
      const share = (100 - newPercent) / otherGoals.length;
      otherGoals.forEach((g) => {
        g.percentage = Math.max(0, share);
        g.amount = (amount * g.percentage) / 100;
      });
    }

    const total = goals.reduce((sum, g) => sum + g.percentage, 0);
    const delta = 100 - total;
    if (delta !== 0 && otherGoals.length > 0) {
      goals[goals.length - 1].percentage = Math.round((goals[goals.length - 1].percentage + delta) * 10) / 10;
      goals[goals.length - 1].amount = (amount * goals[goals.length - 1].percentage) / 100;
    }
    setSubGoals(goals);
  };

  const handleProceed = () => {
    if (step === 1) {
      const finalAmt = customAmount ? Number(customAmount) : amount;
      if (!finalAmt || finalAmt <= 0) {
        alert("Please select or enter a valid amount.");
        return;
      }
      setAmount(finalAmt);
      setStep(2);
    } else if (step === 2) {
      setStep(3);
    } else if (step === 3) {
      if (!consentChecked) {
        alert("You must acknowledge the surplus fund rollover policy to proceed.");
        return;
      }
      const allocationMap: Record<string, number> = {};
      subGoals.forEach((sg) => { allocationMap[sg.id] = sg.percentage; });
      addDonation({
        campaignId: campaign.id,
        donorName: cp8Checked ? lhdn.fullName : "Anonymous Donor",
        amount: amount,
        channel: "ONLINE_FPX",
        taxExemptionRequired: cp8Checked,
        allocationJson: allocationMap,
      });
      setStep(4);
    }
  };

  const handleMockCp8Download = () => {
    setShowReceiptModal(true);
  };

  if (!campaign) {
    return (
      <div className="p-10 text-center">
        <h2 className="text-xl font-bold">Campaign not found</h2>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-6 flex flex-col gap-4 max-w-6xl mx-auto font-sans text-slate-900">

      {/* Back button and Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3">
        <div className="flex items-center gap-3">
          <button
            onClick={() => router.push("/donor")}
            className="inline-flex items-center justify-center p-2 rounded-xl bg-slate-50 border border-slate-200 text-slate-500 hover:text-slate-800 transition-all cursor-pointer shrink-0"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <div className="flex items-center gap-1.5 mb-0.5">
              <Heart className="w-3.5 h-3.5 fill-red-500 text-red-500" />
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                Secure Escrow Donation
              </span>
            </div>
            <h1 className="text-xl font-extrabold tracking-tight text-slate-900 leading-none line-clamp-1">
              {campaign.title}
            </h1>
          </div>
        </div>

        {/* Info label */}
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-blue-100 bg-blue-50 text-[10px] font-bold text-blue-700 uppercase tracking-wider h-fit w-fit shrink-0">
          <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
          <span>Escrow Protected</span>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {/* ── Steps 1–3: Form ─────────────────────────────── */}
        {step < 4 ? (
          <motion.div
            key="unified-checkout"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start"
          >
            {/* Left Column: Amount & Tax details (span 7) */}
            <div className="lg:col-span-7 flex flex-col gap-4">
              {/* Select Amount Card */}
              <div className="p-4 rounded-2xl border border-slate-200 bg-white shadow-sm flex flex-col gap-3">
                <div>
                  <h2 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                    1. Select Pledge Amount
                  </h2>
                  <p className="text-[10px] text-slate-500 mt-0.5">Choose a preset amount or enter a custom value in RM</p>
                </div>

                <div className="grid grid-cols-4 gap-2">
                  {[50, 100, 250, 500].map((amt) => {
                    const currentSelected = amount === amt && !customAmount;
                    return (
                      <button
                        key={amt}
                        type="button"
                        onClick={() => {
                          setAmount(amt);
                          setCustomAmount("");
                        }}
                        className={`py-2.5 rounded-xl border font-bold text-xs transition-all cursor-pointer ${
                          currentSelected
                            ? "bg-blue-600 border-blue-600 text-white shadow-md shadow-blue-500/20"
                            : "bg-white hover:bg-blue-50/50 border-slate-200 text-slate-800"
                        }`}
                      >
                        RM {amt}
                      </button>
                    );
                  })}
                </div>

                <div className="relative">
                  <span className="absolute left-3.5 top-2 text-xs font-bold text-slate-400">RM</span>
                  <input
                    type="number"
                    placeholder="Enter custom amount"
                    value={customAmount}
                    onChange={(e) => {
                      setCustomAmount(e.target.value);
                      setAmount(Number(e.target.value) || 0);
                    }}
                    className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-200 bg-white text-xs text-slate-900 font-bold focus:outline-none focus:border-blue-500 placeholder:text-slate-400"
                  />
                </div>

                {/* Payment methods */}
                <div className="flex flex-col gap-2 border-t border-slate-100 pt-3">
                  <label className="text-[10px] font-bold text-slate-700 uppercase tracking-wider">Payment Channel</label>
                  <div className="flex gap-2.5">
                    {["FPX Online Banking", "DuitNow QR"].map((method) => (
                      <div key={method} className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 bg-slate-50 text-[10px] font-semibold text-slate-600 cursor-not-allowed opacity-75">
                        <ShieldCheck className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                        {method}
                      </div>
                    ))}
                    <span className="text-[9px] text-slate-400 self-center font-medium">(Simulation only)</span>
                  </div>
                </div>
              </div>

              {/* Tax Exemption Card */}
              <div className="p-4 rounded-2xl border border-slate-200 bg-white shadow-sm flex flex-col gap-3">
                <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                  <h2 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                    2. Tax Exemption (CP8)
                  </h2>
                  <span className="text-[9px] font-bold text-slate-400 bg-slate-100 border px-1.5 py-0.5 rounded-md uppercase tracking-wider">LHDN Malaysia</span>
                </div>

                <label className="flex items-start gap-3 cursor-pointer group">
                  <div
                    onClick={() => setCp8Checked(!cp8Checked)}
                    className={`w-5 h-5 rounded-md border-2 flex items-center justify-center shrink-0 mt-0.5 transition-all cursor-pointer ${
                      cp8Checked ? "bg-blue-600 border-blue-600" : "border-slate-300 bg-white group-hover:border-blue-400"
                    }`}
                  >
                    {cp8Checked && <CheckCircle className="w-3.5 h-3.5 text-white" />}
                  </div>
                  <div>
                    <span className="text-xs font-semibold text-slate-800">
                      Request LHDN Tax Exemption Receipt
                    </span>
                    <p className="text-[10px] text-slate-500 mt-0.5">
                      Check this to auto-generate a verified CP8 document for tax relief deductions.
                    </p>
                  </div>
                </label>

                {/* Conditional LHDN Form */}
                {cp8Checked && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                  >
                    <div className="flex flex-col gap-3 p-3.5 rounded-xl bg-blue-50/50 border border-blue-100 mt-1">
                      <div className="grid grid-cols-2 gap-3">
                        <div className="flex flex-col gap-1">
                          <label className="text-[9px] font-bold text-slate-600 uppercase tracking-wider">
                            Full Name (per IC)
                          </label>
                          <input
                            type="text"
                            value={lhdn.fullName}
                            onChange={(e) => setLhdn({ ...lhdn, fullName: e.target.value })}
                            className="px-2.5 py-1.5 rounded-lg border border-blue-200 bg-white text-xs font-semibold text-slate-900 focus:outline-none focus:border-blue-500"
                          />
                        </div>
                        <div className="flex flex-col gap-1">
                          <label className="text-[9px] font-bold text-slate-600 uppercase tracking-wider">
                            IC / Passport Number
                          </label>
                          <input
                            type="text"
                            value={lhdn.icNumber}
                            onChange={(e) => setLhdn({ ...lhdn, icNumber: e.target.value })}
                            className="px-2.5 py-1.5 rounded-lg border border-blue-200 bg-white text-xs font-semibold text-slate-900 focus:outline-none focus:border-blue-500"
                          />
                        </div>
                      </div>
                      <div className="flex flex-col gap-1">
                        <label className="text-[9px] font-bold text-slate-600 uppercase tracking-wider">
                          Tax Filing Address
                        </label>
                        <input
                          type="text"
                          value={lhdn.address}
                          onChange={(e) => setLhdn({ ...lhdn, address: e.target.value })}
                          className="px-2.5 py-1.5 rounded-lg border border-blue-200 bg-white text-xs font-semibold text-slate-900 focus:outline-none focus:border-blue-500"
                        />
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>
            </div>

            {/* Right Column: Goal Allocations & Actions (span 5) */}
            <div className="lg:col-span-5 flex flex-col gap-4">
              {/* Allocations Card */}
              <div className="p-4 rounded-2xl border border-slate-200 bg-white shadow-sm flex flex-col gap-3">
                <div className="border-b border-slate-100 pb-2">
                  <h2 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                    3. Direct Your Funds
                  </h2>
                  <p className="text-[10px] text-slate-500 mt-0.5">Drag to adjust allocations. Total must equal 100%.</p>
                </div>

                <div className="flex flex-col gap-2.5 max-h-56 overflow-y-auto pr-1">
                  {subGoals.map((sg) => (
                    <div key={sg.id} className="flex flex-col gap-1 bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                      <div className="flex items-center justify-between text-[11px] font-bold">
                        <span className="text-slate-700 truncate max-w-[140px]">{sg.name}</span>
                        <span className="text-blue-600 tabular-nums">
                          {sg.percentage.toFixed(0)}% · RM {(((customAmount ? Number(customAmount) : amount) * sg.percentage) / 100).toFixed(0)}
                        </span>
                      </div>
                      <input
                        type="range"
                        min="0"
                        max="100"
                        step="1"
                        value={sg.percentage}
                        onChange={(e) => handleSliderChange(sg.id, Number(e.target.value))}
                        className="w-full accent-blue-600 cursor-ew-resize h-1 rounded-lg outline-none"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Policy Consent Card */}
              <div className="p-4 rounded-2xl border border-amber-200 bg-amber-50/50 shadow-sm flex flex-col gap-2.5">
                <div className="flex items-center gap-1.5">
                  <Lock className="w-3.5 h-3.5 text-amber-600" />
                  <span className="text-[10px] font-bold text-amber-800 uppercase tracking-wider">Platform Policy</span>
                </div>
                <label className="flex items-start gap-2.5 cursor-pointer group">
                  <div
                    onClick={() => setConsentChecked(!consentChecked)}
                    className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 mt-0.5 transition-all cursor-pointer ${
                      consentChecked ? "bg-amber-500 border-amber-500" : "border-amber-300 bg-white group-hover:border-amber-400"
                    }`}
                  >
                    {consentChecked && <CheckCircle className="w-3 h-3 text-white" />}
                  </div>
                  <p className="text-[10px] text-amber-900 leading-relaxed font-semibold">
                    I agree that surplus funds remaining after the 30-day campaign period roll over into the NGO&apos;s Restricted General Fund.
                  </p>
                </label>
              </div>

              {/* Confirm Payout Action Card */}
              <div className="p-4 rounded-2xl border border-slate-200 bg-white shadow-sm flex flex-col gap-3">
                <div className="flex justify-between items-center text-xs border-b border-slate-100 pb-2">
                  <span className="font-bold text-slate-500 uppercase tracking-wider">Total Donation</span>
                  <span className="text-xl font-black text-blue-700">RM {customAmount ? Number(customAmount) : amount}</span>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    const finalAmt = customAmount ? Number(customAmount) : amount;
                    if (!finalAmt || finalAmt <= 0) {
                      alert("Please select or enter a valid amount.");
                      return;
                    }
                    if (cp8Checked && (!lhdn.fullName || !lhdn.icNumber || !lhdn.address)) {
                      alert("Please fill in all LHDN tax details.");
                      return;
                    }
                    if (!consentChecked) {
                      alert("You must acknowledge the platform rollover policy to proceed.");
                      return;
                    }
                    const allocationMap: Record<string, number> = {};
                    subGoals.forEach((sg) => {
                      allocationMap[sg.id] = sg.percentage;
                    });
                    addDonation({
                      campaignId: campaign.id,
                      donorName: cp8Checked ? lhdn.fullName : "Anonymous Donor",
                      amount: finalAmt,
                      channel: "ONLINE_FPX",
                      taxExemptionRequired: cp8Checked,
                      allocationJson: allocationMap,
                    });
                    setStep(4);
                  }}
                  className="flex items-center justify-center gap-1.5 w-full py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-black shadow-md shadow-blue-500/20 transition-all uppercase tracking-wider group cursor-pointer"
                >
                  <span>Confirm &amp; Pledge RM {customAmount ? Number(customAmount) : amount}</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </button>
              </div>
            </div>
          </motion.div>
        ) : (
          /* ── STEP 4: Success ─────────────────────────────── */
          <div className="max-w-md mx-auto w-full">
            <motion.div
              key="success-screen"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xl flex flex-col items-center text-center gap-5"
            >
              <div className="p-3 bg-teal-600 text-white rounded-full shadow-md">
                <CheckCircle className="w-6 h-6" />
              </div>

              <div className="flex flex-col gap-1.5">
                <h2 className="text-xl font-black text-teal-800 uppercase tracking-tight">
                  Donation Successful
                </h2>
                <p className="text-xs text-slate-500 font-semibold max-w-sm leading-relaxed">
                  Your <strong>RM {amount}</strong> has been locked in escrow and will be released automatically when AI audit receipts match.
                </p>
              </div>

              {/* Allocation summary */}
              <div className="w-full p-4 rounded-xl border border-slate-200 bg-slate-50 text-left flex flex-col gap-2">
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block border-b border-slate-100 pb-1.5">Allocation Summary</span>
                {subGoals.map((sg) => (
                  <div key={sg.id} className="flex items-center justify-between text-xs">
                    <span className="text-slate-600 font-medium truncate max-w-[180px]">{sg.name}</span>
                    <span className="font-bold text-slate-800">
                      RM {((amount * sg.percentage) / 100).toFixed(0)}
                      <span className="text-slate-400 font-medium ml-1">({sg.percentage.toFixed(0)}%)</span>
                    </span>
                  </div>
                ))}
              </div>

              {/* CP8 download button */}
              {cp8Checked && (
                <button
                  onClick={handleMockCp8Download}
                  className="w-full flex items-center justify-center gap-2 px-5 py-2.5 border border-blue-200 bg-blue-50 hover:bg-blue-100 text-blue-700 rounded-xl text-xs font-bold transition-all uppercase tracking-wider group cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  <span>Download CP8 Tax Receipt (PDF)</span>
                </button>
              )}

              <div className="flex flex-col gap-2.5 w-full mt-2">
                <button
                  onClick={() => router.push("/impact")}
                  className="w-full flex items-center justify-center gap-1.5 px-6 py-3 bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-white rounded-xl text-xs font-black shadow-md shadow-teal-500/20 transition-all uppercase tracking-wider group cursor-pointer"
                >
                  <span>View Impact Ledger</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </button>
                <button
                  onClick={() => router.push("/donor")}
                  className="text-[10px] font-bold text-slate-400 hover:text-slate-700 transition-colors uppercase tracking-wider"
                >
                  Back to Campaigns
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ── CP8 Receipt Modal ────────────────────────────── */}
      <AnimatePresence>
        {showReceiptModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setShowReceiptModal(false)}
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-sm w-full p-6 flex flex-col gap-5"
            >
              {/* Mock CP8 receipt */}
              <div className="flex items-center gap-2 border-b border-slate-100 pb-4">
                <FileText className="w-5 h-5 text-blue-600" />
                <div>
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Mock Document</span>
                  <h3 className="text-sm font-black text-slate-900">CP8 Tax Exemption Receipt</h3>
                </div>
              </div>

              <div className="flex flex-col gap-2 text-xs text-slate-700 bg-slate-50 rounded-xl p-4 border border-slate-200 font-mono leading-relaxed">
                <div className="flex justify-between"><span className="text-slate-500">Receipt No.</span><span className="font-bold">CP8-2026-00{Math.floor(Math.random() * 9000 + 1000)}</span></div>
                <div className="flex justify-between"><span className="text-slate-500">Donor Name</span><span className="font-bold">{lhdn.fullName}</span></div>
                <div className="flex justify-between"><span className="text-slate-500">IC Number</span><span className="font-bold">{lhdn.icNumber}</span></div>
                <div className="flex justify-between"><span className="text-slate-500">Campaign</span><span className="font-bold text-right max-w-[160px] truncate">{campaign.title}</span></div>
                <div className="flex justify-between"><span className="text-slate-500">Amount</span><span className="font-bold text-blue-700">RM {amount}.00</span></div>
                <div className="flex justify-between"><span className="text-slate-500">Date</span><span className="font-bold">{new Date().toLocaleDateString("en-MY")}</span></div>
                <div className="flex justify-between"><span className="text-slate-500">Status</span><span className="font-bold text-green-600">VERIFIED ✓</span></div>
              </div>

              <p className="text-[10px] text-slate-400 text-center font-medium">
                Simulation only — In production, this would trigger a real LHDN-compliant CP8 PDF generation.
              </p>

              <button
                onClick={() => setShowReceiptModal(false)}
                className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl transition-colors uppercase tracking-wider"
              >
                Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
