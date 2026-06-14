"use client";

import React, { useState, useEffect } from "react";
import { useMockData, SubGoal } from "@/context/MockDataContext";
import { useRouter } from "next/navigation";
import { 
  Upload, 
  Sparkles,
  RefreshCw,
  CheckCircle,
  ArrowRight,
  Droplet,
  GraduationCap,
  HeartPulse,
  Settings
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";

export default function NgoCampaignBuilderPage() {
  const { createCampaign } = useMockData();
  const router = useRouter();

  // Form states
  const [title, setTitle] = useState("Sabah Clean Water & Hygiene Project");
  const [description, setDescription] = useState("Providing gravity-fed water pumps and primary health sanitization workshops to communities.");
  const [targetAmount, setTargetAmount] = useState(50000);
  const [coverImage, setCoverImage] = useState("https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=800");
  
  // File upload state
  const [coverFile, setCoverFile] = useState<File | null>(null);
  const [budgetFile, setBudgetFile] = useState<File | null>(null);
  
  // Workflow states
  const [isParsing, setIsParsing] = useState(false);
  const [hasAllocations, setHasAllocations] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  // Subgoal sliders
  const [subGoals, setSubGoals] = useState<SubGoal[]>([
    { id: "sg-1", name: "Water", amount: 20000, percentage: 40, source: "AI_GENERATED" },
    { id: "sg-2", name: "Education", amount: 10000, percentage: 20, source: "AI_GENERATED" },
    { id: "sg-3", name: "Health", amount: 12500, percentage: 25, source: "AI_GENERATED" },
    { id: "sg-4", name: "Operations", amount: 7500, percentage: 15, source: "AI_GENERATED" }
  ]);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const handleGenerateAllocation = async () => {
    if (!budgetFile) {
      alert("Please upload a budget xlsx/pdf sheet first.");
      return;
    }
    setIsParsing(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsParsing(false);
    setHasAllocations(true);
  };

  const handleSliderChange = (id: string, newPercent: number) => {
    const goals = [...subGoals];
    const targetIdx = goals.findIndex((g) => g.id === id);
    if (targetIdx === -1) return;

    const oldPercent = goals[targetIdx].percentage;
    const diff = newPercent - oldPercent;

    goals[targetIdx].percentage = newPercent;
    goals[targetIdx].amount = (targetAmount * newPercent) / 100;

    const otherGoals = goals.filter((g) => g.id !== id);
    const sumOthers = otherGoals.reduce((sum, g) => sum + g.percentage, 0);

    if (sumOthers > 0) {
      otherGoals.forEach((g) => {
        const factor = (sumOthers - diff) / sumOthers;
        g.percentage = Math.max(0, Math.round(g.percentage * factor * 10) / 10);
        g.amount = (targetAmount * g.percentage) / 100;
      });
    } else {
      const share = (100 - newPercent) / otherGoals.length;
      otherGoals.forEach((g) => {
        g.percentage = Math.max(0, share);
        g.amount = (targetAmount * g.percentage) / 100;
      });
    }

    // Adjust rounding difference
    const total = goals.reduce((sum, g) => sum + g.percentage, 0);
    const delta = 100 - total;
    if (delta !== 0 && otherGoals.length > 0) {
      goals[goals.length - 1].percentage = Math.round((goals[goals.length - 1].percentage + delta) * 10) / 10;
      goals[goals.length - 1].amount = (targetAmount * goals[goals.length - 1].percentage) / 100;
    }

    setSubGoals(goals);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createCampaign({
      title,
      description,
      targetAmount,
      status: "LIVE", 
      startDate: new Date().toISOString().split("T")[0],
      endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
      coverImage,
      subGoals
    });
    setIsSubmitted(true);
  };

  const COLORS = ["#3b82f6", "#10b981", "#ef4444", "#8b5cf6"];
  const ICONS = [Droplet, GraduationCap, HeartPulse, Settings];

  const chartData = subGoals.map((g, idx) => ({
    name: g.name,
    value: g.percentage,
    color: COLORS[idx % COLORS.length]
  }));

  return (
    <div className="p-6 md:p-10 flex flex-col gap-8 max-w-2xl mx-auto font-sans text-slate-900">
      
      {/* Header */}
      <div className="border-b border-slate-100 pb-6">
        <h1 className="text-3xl font-extrabold tracking-tight bg-gradient-to-r from-slate-900 to-blue-900 bg-clip-text text-transparent">
          NGO Campaign Builder
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Create budget allocations, set transparency escrow configurations, and launch social causes.
        </p>
      </div>

      <AnimatePresence mode="wait">
        {!isSubmitted ? (
          <motion.div
            key="builder-form"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="flex flex-col gap-6"
          >
            <form onSubmit={handleSubmit} className="p-6 rounded-2xl bg-white border border-blue-200 shadow-sm flex flex-col gap-5">
              
              {/* Campaign Inputs */}
              <div className="flex flex-col gap-4">
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                    Campaign Title
                  </label>
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="px-3.5 py-2 rounded-xl border border-blue-200 bg-white text-sm focus:outline-none focus:border-blue-500 text-slate-900"
                    placeholder="Sabah Clean Water Project"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                    Description
                  </label>
                  <textarea
                    required
                    rows={3}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="px-3.5 py-2 rounded-xl border border-blue-200 bg-white text-sm focus:outline-none focus:border-blue-500 text-slate-900 resize-none"
                    placeholder="Provide details about campaign impact objectives..."
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                    Target Amount (RM)
                  </label>
                  <input
                    type="number"
                    required
                    value={targetAmount}
                    onChange={(e) => setTargetAmount(Number(e.target.value))}
                    className="px-3.5 py-2 rounded-xl border border-blue-200 bg-white text-sm focus:outline-none focus:border-blue-500 text-slate-900"
                  />
                </div>

                {/* Cover Upload */}
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                    Cover Upload
                  </label>
                  <div className="flex items-center gap-3">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => {
                        if (e.target.files?.[0]) setCoverFile(e.target.files[0]);
                      }}
                      className="hidden"
                      id="cover-upload"
                    />
                    <label 
                      htmlFor="cover-upload"
                      className="cursor-pointer px-4 py-2 border border-blue-200 rounded-xl text-xs font-bold text-slate-700 hover:bg-slate-50 transition-colors flex items-center gap-1.5"
                    >
                      <Upload className="w-4 h-4 text-blue-600" />
                      Choose File
                    </label>
                    <span className="text-xs text-slate-500 font-medium">
                      {coverFile ? coverFile.name : "default_cover.jpg (using fallback URL)"}
                    </span>
                  </div>
                </div>

                {/* Budget Upload */}
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                    Budget Upload
                  </label>
                  <div className="border border-dashed border-blue-200 rounded-xl p-5 flex flex-col items-center justify-center gap-2 bg-blue-50/5 relative group">
                    <input
                      type="file"
                      accept=".xlsx,.xls,.pdf"
                      onChange={(e) => {
                        if (e.target.files?.[0]) setBudgetFile(e.target.files[0]);
                      }}
                      className="absolute inset-0 opacity-0 cursor-pointer"
                    />
                    <Upload className="w-5 h-5 text-blue-500 group-hover:scale-105 transition-transform" />
                    <span className="text-xs font-bold text-slate-800">
                      {budgetFile ? budgetFile.name : "Drag & drop excel budget sheet or browse"}
                    </span>
                    {!budgetFile && (
                      <button
                        type="button"
                        onClick={() => {
                          setBudgetFile(new File(["budget"], "sabah_water_budget.xlsx"));
                        }}
                        className="mt-1 text-[10px] font-bold uppercase tracking-wider text-white bg-blue-600 hover:bg-blue-700 px-3 py-1.5 rounded-lg relative z-10 shadow-sm"
                      >
                        Use Sample Budget
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* Generate Allocation Button */}
              {!hasAllocations && (
                <button
                  type="button"
                  onClick={handleGenerateAllocation}
                  disabled={isParsing || !budgetFile}
                  className="w-full py-3 bg-gradient-to-r from-blue-600 to-teal-500 hover:from-blue-700 hover:to-teal-600 text-white rounded-xl text-xs font-bold shadow-md transition-all flex items-center justify-center gap-1.5 uppercase tracking-wider disabled:opacity-50"
                >
                  {isParsing ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      <span>Parsing Budget Sheet...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4" />
                      <span>Generate Allocation</span>
                    </>
                  )}
                </button>
              )}

              {/* Output Allocation Results */}
              {hasAllocations && (
                <div className="border-t border-slate-100 pt-5 mt-3 flex flex-col gap-6">
                  
                  {/* Recharts Pie Chart representation */}
                  <div className="flex flex-col md:flex-row items-center gap-6 bg-slate-50 p-4 rounded-2xl border border-slate-200">
                    <div className="w-32 h-32 shrink-0">
                      {isMounted && (
                        <ResponsiveContainer width="100%" height="100%">
                          <PieChart>
                            <Pie
                              data={chartData}
                              cx="50%"
                              cy="50%"
                              innerRadius={28}
                              outerRadius={45}
                              paddingAngle={3}
                              dataKey="value"
                            >
                              {chartData.map((entry, idx) => (
                                <Cell key={`cell-${idx}`} fill={entry.color} />
                              ))}
                            </Pie>
                          </PieChart>
                        </ResponsiveContainer>
                      )}
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <span className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                        AI Spend Splits Config
                      </span>
                      <span className="text-[10px] text-slate-500 leading-relaxed font-medium">
                        Budget structure converted into smart contract escrow sub-goals. Adjust values proportionally.
                      </span>
                    </div>
                  </div>

                  {/* 4 Cards: Water, Education, Health, Operations */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {subGoals.map((sg, idx) => {
                      const IconComponent = ICONS[idx % ICONS.length];
                      return (
                        <div key={sg.id} className="p-4 rounded-xl border border-blue-150 bg-white flex flex-col gap-2.5 shadow-sm">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-1.5">
                              <div className="p-1.5 rounded-lg bg-blue-50 text-blue-600">
                                <IconComponent className="w-4 h-4" />
                              </div>
                              <span className="text-xs font-bold text-slate-800">{sg.name}</span>
                            </div>
                            <span className="text-xs font-black text-slate-900">
                              {sg.percentage.toFixed(1)}% (RM {sg.amount.toLocaleString()})
                            </span>
                          </div>

                          <input
                            type="range"
                            min="0"
                            max="100"
                            step="0.5"
                            value={sg.percentage}
                            onChange={(e) => handleSliderChange(sg.id, Number(e.target.value))}
                            className="w-full accent-blue-600 cursor-ew-resize bg-blue-100 h-1.5 rounded-lg outline-none"
                          />
                        </div>
                      );
                    })}
                  </div>

                  {/* Submit Campaign button */}
                  <button
                    type="submit"
                    className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-black shadow-lg shadow-blue-500/20 transition-all uppercase tracking-wider mt-3"
                  >
                    Submit Campaign
                  </button>
                </div>
              )}
            </form>
          </motion.div>
        ) : (
          <motion.div
            key="success-screen"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="p-8 rounded-2xl bg-teal-50 border border-teal-200 shadow-xl flex flex-col items-center text-center gap-6"
          >
            <div className="p-4 bg-teal-600 text-white rounded-full shadow-md">
              <CheckCircle className="w-8 h-8" />
            </div>

            <div className="flex flex-col gap-2">
              <h2 className="text-2xl font-black text-teal-800 uppercase tracking-tight">
                Campaign Submitted
              </h2>
              <p className="text-sm text-slate-600 font-medium max-w-md">
                Your escrow campaign splits have been generated. The protocol is verified and live for donor discovery.
              </p>
            </div>

            <button
              onClick={() => router.push("/donor")}
              className="flex items-center gap-1.5 px-8 py-3.5 bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-750 text-white rounded-xl text-xs font-black shadow-lg shadow-teal-500/20 transition-all uppercase tracking-wider group"
            >
              <span>Continue to Donation</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
