"use client";

import React, { useState } from "react";
import { useMockData } from "@/context/MockDataContext";
import { useRouter } from "next/navigation";
import { 
  Building2, 
  Upload, 
  CheckCircle2, 
  ShieldCheck,
  RefreshCw,
  ArrowRight,
  UserCheck,
  BadgeCheck,
  Lock
} from "lucide-react";
import { motion } from "framer-motion";

export default function NgoVerificationPage() {
  const { ngo, updateNgo } = useMockData();
  const router = useRouter();
  
  // Local form state
  const [name, setName] = useState(ngo.name);
  const [regNum, setRegNum] = useState(ngo.registrationNumber);
  const [bankAcc, setBankAcc] = useState(ngo.bankAccount);
  const [bankName, setBankName] = useState(ngo.bankName);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  
  // Flow state
  const [isVerifying, setIsVerifying] = useState(false);
  const [currentStep, setCurrentStep] = useState<"idle" | "upload" | "checking_registry" | "matching_account" | "complete">(
    ngo.verificationStatus === "VERIFIED" ? "complete" : "idle"
  );
  // Demo scenario toggle — switch between VERIFIED and LOCKED result
  const [showLockedScenario, setShowLockedScenario] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const loadSampleFile = () => {
    const dummyFile = new File(["dummy bank statement content"], "maybank_statement_2026.pdf", { type: "application/pdf" });
    setSelectedFile(dummyFile);
  };

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedFile) {
      alert("Please upload a bank statement document first.");
      return;
    }

    setIsVerifying(true);
    
    // Flow: Upload -> Checking Registry -> Matching Account -> Verification Complete
    setCurrentStep("upload");
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    setCurrentStep("checking_registry");
    await new Promise(resolve => setTimeout(resolve, 1200));
    
    setCurrentStep("matching_account");
    await new Promise(resolve => setTimeout(resolve, 1200));
    
    setCurrentStep("complete");
    setIsVerifying(false);

    updateNgo({
      name,
      registrationNumber: regNum,
      bankAccount: bankAcc,
      bankName,
      verificationStatus: "VERIFIED",
      verificationScore: 96
    });
  };

  return (
    <div className="p-4 md:p-6 flex flex-col gap-6 max-w-4xl mx-auto font-sans text-slate-900">
      {/* Page Header */}
      <div className="border-b border-slate-100 pb-4">
        <h1 className="text-2xl font-extrabold tracking-tight bg-gradient-to-r from-slate-900 to-blue-900 bg-clip-text text-transparent">
          NGO Verification
        </h1>
        <p className="text-xs text-slate-500 mt-0.5">
          Verify NGO registry matching details and bank information for crowdfunding clearance.
        </p>
      </div>

      {currentStep !== "complete" && (
        <div className="p-5 rounded-2xl bg-white border border-blue-200 shadow-sm flex flex-col gap-5">
          <div className="flex items-center gap-2">
            <Building2 className="w-4 h-4 text-blue-600" />
            <h2 className="font-extrabold text-xs uppercase tracking-wider text-slate-800">
              Onboarding Registry & Bank Partner Profile
            </h2>
          </div>

          <form onSubmit={handleVerify} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Left Column: Form Fields */}
            <div className="flex flex-col gap-4">
              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                  Organization Name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="px-3.5 py-2.5 rounded-xl border border-blue-200 bg-white text-xs focus:outline-none focus:border-blue-500 text-slate-900"
                  placeholder="Helping Hands Foundation"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                  Registration Number
                </label>
                <input
                  type="text"
                  required
                  value={regNum}
                  onChange={(e) => setRegNum(e.target.value)}
                  className="px-3.5 py-2.5 rounded-xl border border-blue-200 bg-white text-xs focus:outline-none focus:border-blue-500 text-slate-900"
                  placeholder="ROS-5524/2018-SEL"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                  Bank Name
                </label>
                <input
                  type="text"
                  required
                  value={bankName}
                  onChange={(e) => setBankName(e.target.value)}
                  className="px-3.5 py-2.5 rounded-xl border border-blue-200 bg-white text-xs focus:outline-none focus:border-blue-500 text-slate-900"
                  placeholder="Malayan Banking Berhad"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                  Account Number
                </label>
                <input
                  type="text"
                  required
                  value={bankAcc}
                  onChange={(e) => setBankAcc(e.target.value)}
                  className="px-3.5 py-2.5 rounded-xl border border-blue-200 bg-white text-xs focus:outline-none focus:border-blue-500 text-slate-900"
                  placeholder="1234567890"
                />
              </div>
            </div>

            {/* Right Column: Statement Upload & Verify Trigger */}
            <div className="flex flex-col gap-4 justify-between">
              <div className="flex flex-col gap-1 flex-1">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                  Upload Statement
                </label>
                
                <div className="border border-dashed border-blue-200 rounded-2xl p-5 flex flex-col items-center justify-center gap-3 bg-blue-50/5 hover:bg-blue-50/15 transition-colors relative group h-full">
                  <input
                    type="file"
                    accept=".pdf,image/*"
                    onChange={handleFileChange}
                    className="absolute inset-0 opacity-0 cursor-pointer"
                  />
                  
                  <div className="p-2.5 bg-white rounded-xl shadow-sm border border-blue-100 text-blue-500 group-hover:scale-105 transition-transform">
                    <Upload className="w-5 h-5" />
                  </div>

                  <div className="flex flex-col items-center text-center">
                    <span className="text-xs font-bold text-slate-800">
                      {selectedFile ? selectedFile.name : "Drag & drop bank statement or click to browse"}
                    </span>
                    <span className="text-[10px] text-slate-500 mt-1 font-medium">
                      PDF or image statements used to match credentials
                    </span>
                  </div>

                  {!selectedFile && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        loadSampleFile();
                      }}
                      className="mt-2 text-[10px] font-bold uppercase tracking-wider text-white bg-blue-600 hover:bg-blue-700 px-3.5 py-2 rounded-xl transition-all shadow-md relative z-10"
                    >
                      Use Sample Bank Statement File
                    </button>
                  )}
                </div>
              </div>

              {/* Submit Action */}
              <button
                type="submit"
                disabled={isVerifying}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl shadow-md transition-all disabled:opacity-50 flex items-center justify-center gap-2 uppercase tracking-wider text-xs"
              >
                {isVerifying ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>Invoking Trust Engine...</span>
                  </>
                ) : (
                  <>
                    <ShieldCheck className="w-4 h-4" />
                    <span>Verify NGO</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Progressing Verification Flow Status Visual */}
      {isVerifying && (
        <div className="p-6 rounded-2xl bg-white border border-blue-200 shadow-sm flex flex-col gap-4">
          <h3 className="font-extrabold text-sm uppercase tracking-wider text-slate-400">
            Trust Engine Checklist Flow
          </h3>

          <div className="flex flex-col gap-3.5">
            <div className="flex items-center gap-3">
              <div className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                currentStep === "upload" || currentStep === "checking_registry" || currentStep === "matching_account"
                  ? "bg-teal-600 text-white" 
                  : "bg-slate-100 text-slate-400"
              }`}>
                ✓
              </div>
              <span className="text-xs font-bold text-slate-800">1. Document Uploaded</span>
            </div>

            <div className="flex items-center gap-3">
              <div className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                currentStep === "checking_registry" || currentStep === "matching_account"
                  ? "bg-teal-600 text-white animate-pulse" 
                  : "bg-slate-100 text-slate-400"
              }`}>
                {currentStep === "upload" ? "○" : "✓"}
              </div>
              <span className="text-xs font-bold text-slate-800">2. Checking SSM Registry APIs</span>
            </div>

            <div className="flex items-center gap-3">
              <div className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                currentStep === "matching_account"
                  ? "bg-teal-600 text-white animate-pulse" 
                  : "bg-slate-100 text-slate-400"
              }`}>
                ○
              </div>
              <span className="text-xs font-bold text-slate-800">3. Matching Partner Bank Account scans</span>
            </div>
          </div>
        </div>
      )}

      {/* Verification Result Display */}
      {currentStep === "complete" && !isVerifying && (
        <div className={`p-6 rounded-2xl bg-white shadow-xl flex flex-col gap-6 border ${
          showLockedScenario ? "border-red-200" : "border-teal-200"
        }`}>

          {/* Scenario toggle */}
          <div className="flex items-center justify-between bg-slate-50 rounded-xl p-3 border border-slate-200">
            <span className="text-xs font-semibold text-slate-600">Demo Scenario</span>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setShowLockedScenario(false)}
                className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                  !showLockedScenario
                    ? "bg-green-600 text-white"
                    : "bg-white border border-slate-200 text-slate-500 hover:bg-slate-50"
                }`}
              >
                ✓ VERIFIED
              </button>
              <button
                onClick={() => setShowLockedScenario(true)}
                className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                  showLockedScenario
                    ? "bg-red-600 text-white"
                    : "bg-white border border-slate-200 text-slate-500 hover:bg-slate-50"
                }`}
              >
                ✗ LOCKED
              </button>
            </div>
          </div>

          <div className="flex items-start justify-between border-b border-slate-100 pb-5">
            <div className="flex flex-col gap-1.5">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                Verification Outcome
              </span>
              <div className="flex items-center gap-2">
                {showLockedScenario ? (
                  <>
                    <span className="text-2xl font-black text-red-600 tracking-tight">STATUS: LOCKED</span>
                    <span className="bg-red-50 border border-red-200 text-red-700 text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                      Flagged
                    </span>
                  </>
                ) : (
                  <>
                    <span className="text-2xl font-black text-green-700 tracking-tight">STATUS: VERIFIED</span>
                    <span className="bg-green-50 border border-green-200 text-green-700 text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                      Active
                    </span>
                  </>
                )}
              </div>
            </div>

            <div className="flex flex-col items-end gap-1">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                Verification Score
              </span>
              <span className={`text-4xl font-black leading-none ${
                showLockedScenario ? "text-red-500" : "text-blue-600"
              }`}>
                {showLockedScenario ? "40" : "96"}<span className="text-2xl">/100</span>
              </span>
            </div>
          </div>

          {/* Score breakdown */}
          <div className="flex flex-col gap-3">
            <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">
              Score Breakdown
            </span>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {[
                { icon: BadgeCheck, label: "Govt API (ROS/SSM)", points: "+40", pass: true },
                { icon: UserCheck, label: "Name Match (AI)", points: "+35", pass: !showLockedScenario },
                { icon: Building2, label: "Account Number", points: "+21", pass: !showLockedScenario },
              ].map(({ icon: Icon, label, points, pass }) => (
                <div
                  key={label}
                  className={`p-4 rounded-xl border flex flex-col gap-1 ${
                    pass
                      ? "border-green-200 bg-green-50"
                      : "border-red-200 bg-red-50"
                  }`}
                >
                  <Icon className={`w-5 h-5 ${pass ? "text-green-600" : "text-red-500"}`} />
                  <span className="text-xs font-bold text-slate-800 mt-1">{label}</span>
                  <span className={`text-[10px] font-bold uppercase mt-0.5 ${
                    pass ? "text-green-700" : "text-red-600"
                  }`}>
                    {pass ? `${points} · MATCH` : "MISMATCH — LOCKED"}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Navigation */}
          <div className="border-t border-slate-100 pt-5 flex items-center justify-between">
            <button
              onClick={() => {
                setCurrentStep("idle");
                setSelectedFile(null);
                setShowLockedScenario(false);
              }}
              className="text-xs font-bold text-slate-400 hover:text-slate-700 transition-colors uppercase tracking-wider bg-transparent border-0 cursor-pointer"
            >
              Re-run Verification
            </button>

            {!showLockedScenario && (
              <button
                onClick={() => router.push("/ngo/campaign")}
                className="flex items-center gap-1.5 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-black shadow-lg shadow-blue-500/20 transition-all uppercase tracking-wider group"
              >
                <span>Create Campaign →</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
