"use client";

import React, { useMemo, useState, useRef, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMockData } from "@/context/MockDataContext";
import { 
  BarChart3, 
  Heart, 
  Sparkles, 
  ShieldCheck, 
  BookOpen, 
  ArrowRight,
  TrendingUp,
  FileCheck,
  Plus,
  Upload,
  XCircle,
  CheckCircle2,
  RefreshCw
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function GlobalImpactDashboard() {
  const router = useRouter();
  const { campaigns, publishImpactReport, resetAllData } = useMockData();

  // Dialog & Form states
  const [showPublisher, setShowPublisher] = useState(false);
  const [selectedCampaignId, setSelectedCampaignId] = useState("");
  const [familiesCount, setFamiliesCount] = useState(50);
  const [notes, setNotes] = useState("");
  const [photoPreset, setPhotoPreset] = useState("p1");

  // Confetti Canvas setup
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [showSuccessToast, setShowSuccessToast] = useState(false);

  const handleRestartDemo = () => {
    resetAllData();
    router.push("/");
  };

  const triggerConfetti = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const colors = ["#3b82f6", "#14b8a6", "#eab308", "#a855f7", "#10b981"];
    
    // Generate particles
    const particles = Array.from({ length: 150 }).map(() => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height - canvas.height,
      r: Math.random() * 6 + 4,
      d: Math.random() * 100,
      color: colors[Math.floor(Math.random() * colors.length)],
      tilt: Math.random() * 10 - 5,
      tiltAngleIncremental: Math.random() * 0.07 + 0.02,
      tiltAngle: 0
    }));

    let animationFrameId: number;

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let remaining = false;

      particles.forEach((p) => {
        p.tiltAngle += p.tiltAngleIncremental;
        p.y += (Math.cos(p.d) + 3 + p.r / 2) / 1.5;
        p.x += Math.sin(p.tiltAngle) * 1.5;
        p.tilt = Math.sin(p.tiltAngle - p.r / 2) * 10;

        if (p.y < canvas.height) {
          remaining = true;
        }

        ctx.beginPath();
        ctx.lineWidth = p.r;
        ctx.strokeStyle = p.color;
        ctx.moveTo(p.x + p.tilt + p.r / 2, p.y);
        ctx.lineTo(p.x + p.tilt, p.y + p.tilt + p.r / 2);
        ctx.stroke();
      });

      if (remaining) {
        animationFrameId = requestAnimationFrame(draw);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    };

    draw();

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  };

  const handlePublishSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCampaignId || !notes || !familiesCount) {
      alert("Please fill in all details.");
      return;
    }

    const photoUrls = photoPreset === "p1"
      ? [
          "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=400",
          "https://images.unsplash.com/photo-1509099836639-18ba1795216d?auto=format&fit=crop&q=80&w=400"
        ]
      : [
          "https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&q=80&w=400",
          "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&q=80&w=400"
        ];

    // Publish to state
    publishImpactReport(selectedCampaignId, {
      familiesHelped: Number(familiesCount),
      photos: photoUrls,
      notes: notes
    });

    // Close form and show success
    setShowPublisher(false);
    setShowSuccessToast(true);
    triggerConfetti();

    // Reset inputs
    setSelectedCampaignId("");
    setNotes("");
    setFamiliesCount(50);

    setTimeout(() => {
      setShowSuccessToast(false);
    }, 4000);
  };

  // Aggregate stats across all campaigns
  const stats = useMemo(() => {
    let totalRaised = 0;
    let totalTarget = 0;
    let totalDisbursed = 0;
    let totalLedgers = 0;
    let verifiedCampaigns = 0;

    campaigns.forEach(c => {
      totalRaised += c.raisedAmount;
      totalTarget += c.targetAmount;
      totalLedgers += c.auditLedger.length;
      if (c.status === "LIVE" || c.status === "COMPLETED") verifiedCampaigns++;

      c.auditLedger.forEach(al => {
        totalDisbursed += al.amount;
      });
    });

    return {
      totalRaised,
      totalTarget,
      totalDisbursed,
      totalLedgers,
      verifiedCampaigns,
      progress: totalTarget > 0 ? (totalRaised / totalTarget) * 100 : 0
    };
  }, [campaigns]);

  // Gather published updates
  const publishedReports = useMemo(() => {
    const list: Array<{ campaignTitle: string; campaignId: string; donationsCount: number; aiSummary: string; photos: string[] }> = [];

    // Seed default baseline report
    list.push({
      campaignTitle: "Clean Water Infrastructure Phase 1 — Rural Sabah",
      campaignId: "campaign-1",
      donationsCount: 48,
      aiSummary: "The clean water pipeline for Ranau district was successfully matched against physical delivery logs. 15 distribution nodes are fully active under custodial escrow releases. Reconciled expenditure verified 100% of HDPE pipe purchases match AI invoice scans. All fund releases approved post-audit.",
      photos: [
        "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=400",
        "https://images.unsplash.com/photo-1509099836639-18ba1795216d?auto=format&fit=crop&q=80&w=400"
      ]
    });

    campaigns.forEach(c => {
      if (c.impactReport) {
        list.push({
          campaignTitle: c.title,
          campaignId: c.id,
          donationsCount: c.donationList?.length || 0,
          aiSummary: c.impactReport.aiSummary,
          photos: c.impactReport.photos
        });
      }
    });

    return list;
  }, [campaigns]);

  return (
    <div className="flex flex-col min-h-screen px-6 py-12 md:py-16 max-w-6xl mx-auto gap-10 md:gap-16 font-sans text-slate-900 relative">
      {/* Canvas Confetti */}
      <canvas 
        ref={canvasRef} 
        className="pointer-events-none fixed inset-0 z-50 w-full h-full" 
      />

      {/* Success Toast */}
      {showSuccessToast && (
        <div className="fixed top-6 right-6 z-50 bg-teal-600 text-white border border-teal-500 shadow-2xl px-4 py-3.5 rounded-xl flex items-center gap-2.5 animate-bounce">
          <CheckCircle2 className="w-5 h-5 text-white" />
          <div className="flex flex-col">
            <span className="text-xs font-bold font-sans">Milestone Published Successfully!</span>
            <span className="text-[10px] text-teal-100 font-medium">Logged immutably to the Social Impact Ledger.</span>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-slate-100 pb-8">
        <div className="flex flex-col items-start gap-2 max-w-xl">
          <div className="flex items-center gap-4">
            <Link
              href="/ngo"
              className="text-xs font-bold text-slate-400 hover:text-blue-600 transition-colors uppercase tracking-widest"
            >
              ← NGO Dashboard
            </Link>
            <span className="text-slate-200">|</span>
            <Link
              href="/donor"
              className="text-xs font-bold text-slate-400 hover:text-blue-600 transition-colors uppercase tracking-widest"
            >
              Donor Discovery
            </Link>
          </div>
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-slate-900 via-blue-900 to-teal-800 bg-clip-text text-transparent mt-2">
            Social Impact Ledger
          </h1>
          <p className="text-sm text-slate-500 font-medium leading-relaxed mt-1">
            Real-time aggregate delivery metrics and verified AI-audited proof of impact across the platform.
          </p>
        </div>

      </div>

      {/* Aggregate Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="p-6 rounded-2xl border border-slate-200 bg-white shadow-sm flex flex-col gap-2">
          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Total Donations Raised</span>
          <span className="text-3xl font-black text-slate-900">RM {stats.totalRaised.toLocaleString()}</span>
          <span className="text-[10px] text-slate-500 font-semibold border-t border-slate-100 pt-2 mt-2">
            Held & disbursed in custodial escrow
          </span>
        </div>

        <div className="p-6 rounded-2xl border border-slate-200 bg-white shadow-sm flex flex-col gap-2">
          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Verified Campaigns</span>
          <span className="text-3xl font-black text-teal-600">{stats.verifiedCampaigns}</span>
          <span className="text-[10px] text-slate-500 font-semibold border-t border-slate-100 pt-2 mt-2">
            Live & completed campaigns
          </span>
        </div>

        <div className="p-6 rounded-2xl border border-slate-200 bg-white shadow-sm flex flex-col gap-2">
          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Escrow Disbursed</span>
          <span className="text-3xl font-black text-blue-600">RM {stats.totalDisbursed.toLocaleString()}</span>
          <span className="text-[10px] text-slate-500 font-semibold border-t border-slate-100 pt-2 mt-2">
            Reconciled post-audit payouts
          </span>
        </div>

        <div className="p-6 rounded-2xl border border-slate-200 bg-white shadow-sm flex flex-col gap-2">
          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">AI Audit Reconciliations</span>
          <span className="text-3xl font-black text-purple-600">{stats.totalLedgers} Records</span>
          <span className="text-[10px] text-slate-500 font-semibold border-t border-slate-100 pt-2 mt-2">
            100% immutable ledger entries
          </span>
        </div>
      </div>

      {/* Verification Shield Info Banner */}
      <div className="p-4 bg-teal-500/5 border border-teal-200/50 rounded-2xl flex items-start gap-3.5">
        <ShieldCheck className="w-6 h-6 text-teal-600 shrink-0 mt-0.5" />
        <div className="flex flex-col gap-0.5">
          <span className="text-xs font-bold text-teal-800 uppercase tracking-wide">AI Audited Trust Assurance</span>
          <p className="text-xs text-slate-750 leading-relaxed font-medium">
            All disbursement events shown on this public ledger are triggered exclusively by matching invoice hashes to corresponding verified bank receipt uploads. Sub-goals split percentages are locked in on-chain escrow layouts to ensure funds cannot be routed to general admin accounts.
          </p>
        </div>
      </div>

      {/* Reports feed */}
      <div className="flex flex-col gap-6">
        <div>
          <h3 className="text-xl font-extrabold text-slate-900">Verified Campaign Delivery Milestones</h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Story log summaries drafted and checked by Multimodal Gemini logs.
          </p>
        </div>

        <div className="flex flex-col gap-8">
          {publishedReports.map((rep, idx) => (
            <div
              key={idx}
              className="p-6 md:p-8 rounded-2xl border border-blue-200 bg-white shadow-sm grid grid-cols-1 lg:grid-cols-3 gap-8 items-start hover:shadow-md transition-shadow"
            >
              <div className="lg:col-span-2 flex flex-col gap-4">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-gradient-to-r from-blue-500/10 to-teal-500/10 text-blue-850 border border-blue-200/50 rounded-full text-[10px] font-bold w-fit uppercase tracking-wider">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Gemini AI Verified Delivery</span>
                </div>

                <div className="flex flex-col gap-1">
                  <h4 className="text-lg font-bold text-slate-900">{rep.campaignTitle}</h4>
                  <p className="text-xs text-slate-500 mt-0.5 font-medium">
                    <strong className="text-teal-600">{rep.donationsCount}</strong> donations recorded · AI-verified fund disbursement.
                  </p>
                </div>

                <p className="text-xs md:text-sm text-slate-700 leading-relaxed font-medium border-t border-slate-100 pt-4">
                  {rep.aiSummary}
                </p>

                <div className="flex items-center gap-2 mt-2">
                  <Link
                    href={`/donor`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 hover:underline uppercase tracking-wider"
                  >
                    <span>View Campaign Discovery</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>

              {/* Photos grid */}
              <div className="grid grid-cols-2 gap-3 shrink-0">
                {rep.photos.map((ph, photoIdx) => (
                  <div key={photoIdx} className="h-28 md:h-32 rounded-xl bg-slate-50 border border-blue-100 overflow-hidden shadow-inner relative group">
                    <img 
                      src={ph} 
                      alt="Verified field deliverable photo"
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Publish Modal Dialog Overlay */}
      {showPublisher && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/55" onClick={() => setShowPublisher(false)} />
          
          <div className="relative bg-white rounded-2xl border border-blue-200 shadow-2xl w-full max-w-lg p-6 flex flex-col gap-5 text-xs font-semibold">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-lg font-extrabold text-slate-950 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-blue-600" />
                Publish Social Impact Milestone
              </h3>
              <button onClick={() => setShowPublisher(false)} className="text-slate-400 hover:text-slate-655">
                <XCircle className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handlePublishSubmit} className="flex flex-col gap-4">
              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Select Completed Campaign</label>
                <select
                  required
                  value={selectedCampaignId}
                  onChange={(e) => setSelectedCampaignId(e.target.value)}
                  className="px-3 py-2 rounded-lg border border-blue-200 bg-white text-slate-900"
                >
                  <option value="">-- Choose Campaign --</option>
                  {campaigns.map(c => (
                    <option key={c.id} value={c.id}>{c.title}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Donation Count</label>
                  <input
                    type="number"
                    required
                    value={familiesCount}
                    onChange={(e) => setFamiliesCount(Number(e.target.value))}
                    className="px-3 py-2 rounded-lg border border-blue-200 bg-white text-slate-900"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Field Photo Presets</label>
                  <select
                    value={photoPreset}
                    onChange={(e) => setPhotoPreset(e.target.value)}
                    className="px-3 py-2 rounded-lg border border-blue-200 bg-white text-slate-900"
                  >
                    <option value="p1">Sabah Pipeline Clean Water Gallery</option>
                    <option value="p2">Refugee Learning Centers Gallery</option>
                  </select>
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">SSM/AI Audited spend summary</label>
                <textarea
                  required
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Explain how funds were matched and physical water pumps / tablets were distributed..."
                  className="px-3 py-2 rounded-lg border border-blue-200 bg-white text-slate-900 resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-md uppercase tracking-wider transition-colors mt-2"
              >
                Log to Immutable Impact Ledger
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
