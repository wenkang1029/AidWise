"use client";

import React, { useState } from "react";
import { useMockData } from "@/context/MockDataContext";
import { FolderHeart, CheckCircle, ShieldAlert, ArrowLeft, Shield, CheckCircle2 } from "lucide-react";
import Link from "next/link";

export default function AdminCampaignsPage() {
  const { campaigns, updateCampaignStatus } = useMockData();
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");

  const handleApprove = (id: string, title: string) => {
    updateCampaignStatus(id, "LIVE");
    setToastMessage(`Campaign "${title}" approved and target split verified!`);
    setShowToast(true);
    setTimeout(() => {
      setShowToast(false);
    }, 3500);
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "LIVE":
        return "bg-blue-50 border-blue-200 text-blue-700";
      case "PENDING_APPROVAL":
        return "bg-amber-50 border-amber-200 text-amber-700 animate-pulse";
      case "COMPLETED":
        return "bg-teal-50 border-teal-200 text-teal-700";
      default:
        return "bg-slate-50 border-slate-200 text-slate-650";
    }
  };

  return (
    <div className="p-6 md:p-10 flex flex-col gap-8 max-w-5xl mx-auto font-sans text-slate-900 relative">
      {/* Toast Notification */}
      {showToast && (
        <div className="fixed top-6 right-6 z-50 bg-teal-605 text-white border border-teal-500 shadow-2xl px-4 py-3.5 rounded-xl flex items-center gap-2.5 animate-bounce">
          <CheckCircle2 className="w-5 h-5 text-white shrink-0" />
          <div className="flex flex-col">
            <span className="text-xs font-bold font-sans">Campaign Authorized</span>
            <span className="text-[10px] text-teal-100 font-medium">{toastMessage}</span>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-slate-100 pb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <FolderHeart className="w-5 h-5 text-purple-650" />
            <span className="text-[10px] font-bold uppercase tracking-widest text-purple-600">Super-Admin Governance</span>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight bg-gradient-to-r from-slate-900 to-purple-900 bg-clip-text text-transparent">
            Campaign Setup Approvals
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Validate crowdfunding budget structures, escrow targets, and AI-generated sub-goal splits.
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

      {/* Campaign List */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
          <span className="text-xs font-bold text-slate-550 uppercase tracking-wider">Crowdfunding escrow setups</span>
          <span className="text-[10px] font-bold px-2 py-0.5 bg-slate-200 text-slate-700 rounded">
            {campaigns.length} total
          </span>
        </div>

        <div className="divide-y divide-slate-150">
          {campaigns.map((c) => (
            <div key={c.id} className="p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 hover:bg-slate-50/30 transition-colors">
              <div className="flex items-start gap-4 flex-1">
                <div className="w-16 h-16 rounded-xl border border-slate-250 bg-slate-100 overflow-hidden shrink-0 shadow-inner">
                  <img
                    src={c.coverImage}
                    alt={c.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex flex-col gap-1 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-slate-900">{c.title}</span>
                    <span className={`px-2.5 py-0.5 rounded-md text-[9px] font-extrabold uppercase tracking-wider border ${getStatusBadge(c.status)}`}>
                      {c.status}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 line-clamp-2 max-w-xl font-medium">
                    {c.description}
                  </p>
                  
                  {/* Escrow target stats */}
                  <div className="flex items-center gap-4 text-[10px] text-slate-500 font-bold uppercase tracking-wide mt-2">
                    <span>Escrow Target: <strong className="text-slate-800">RM {c.targetAmount.toLocaleString()}</strong></span>
                    <span>•</span>
                    <span>Pledged: <strong className="text-teal-650">RM {c.raisedAmount.toLocaleString()}</strong></span>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="shrink-0">
                {c.status === "PENDING_APPROVAL" ? (
                  <button
                    onClick={() => handleApprove(c.id, c.title)}
                    className="px-4 py-2.5 bg-teal-600 hover:bg-teal-700 text-white font-bold rounded-xl text-xs uppercase tracking-wider transition-colors shadow-sm flex items-center gap-1.5"
                  >
                    <CheckCircle className="w-4 h-4" />
                    <span>Approve & Activate</span>
                  </button>
                ) : (
                  <span className="text-[10px] text-slate-450 font-bold uppercase py-2 px-4 bg-slate-50 border border-slate-150 rounded-xl">
                    Target Split Active
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
