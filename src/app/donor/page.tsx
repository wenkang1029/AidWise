"use client";

import React, { useMemo } from "react";
import { useMockData } from "@/context/MockDataContext";
import Link from "next/link";
import { 
  ShieldCheck, 
  Clock, 
  ArrowRight,
  Coins
} from "lucide-react";

export default function DonorDiscoveryPage() {
  const { campaigns, ngo } = useMockData();

  // Filter campaigns
  const activeCampaigns = useMemo(() => {
    return campaigns.filter(c => c.status === "LIVE" || c.status === "COMPLETED");
  }, [campaigns]);

  const formatRM = (val: number) => `RM ${val.toLocaleString()}`;

  return (
    <div className="p-6 md:p-10 flex flex-col gap-8 max-w-5xl mx-auto font-sans text-slate-900">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-6">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight bg-gradient-to-r from-slate-900 to-blue-900 bg-clip-text text-transparent">
            Campaign Discovery
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Browse verified social causes. Your donations lock in secure escrows and disburse based on AI spend audits.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs bg-blue-50 border border-blue-200 px-3 py-1.5 rounded-lg text-blue-800 font-semibold h-fit w-fit">
          <Coins className="w-4 h-4 text-blue-500" />
          <span>Active Role: Donor</span>
        </div>
      </div>

      {/* Campaigns Listing Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {activeCampaigns.map((camp) => {
          const progress = (camp.raisedAmount / camp.targetAmount) * 100;
          return (
            <div 
              key={camp.id} 
              className="rounded-2xl border border-blue-250 bg-white overflow-hidden flex flex-col h-full hover:shadow-lg transition-all relative border-b-4 border-blue-500"
            >
              {/* Cover Image */}
              <div className="h-44 w-full relative bg-slate-100 overflow-hidden">
                <img 
                  src={camp.coverImage} 
                  alt={camp.title}
                  className="w-full h-full object-cover"
                />
                
                {/* Verified Badge */}
                {ngo.verificationStatus === "VERIFIED" && (
                  <div className="absolute top-4 left-4 z-10 flex items-center gap-1 bg-teal-600 text-white text-[9px] font-bold px-2.5 py-1 rounded-full border border-teal-700 shadow-md">
                    <ShieldCheck className="w-3 h-3" />
                    Verified NGO
                  </div>
                )}
              </div>

              {/* Card Body */}
              <div className="p-6 flex flex-col flex-1 gap-4">
                <div className="flex flex-col gap-1">
                  <h3 className="font-extrabold text-slate-900 line-clamp-1">
                    {camp.title}
                  </h3>
                  <p className="text-xs text-slate-550 line-clamp-2 leading-relaxed font-medium">
                    {camp.description}
                  </p>
                </div>

                {/* Progress bar */}
                <div className="flex flex-col gap-1.5 pt-2 border-t border-slate-100">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="text-slate-900 font-bold">{formatRM(camp.raisedAmount)}</span>
                    <span className="text-slate-500 font-bold">Target: {formatRM(camp.targetAmount)}</span>
                  </div>
                  <div className="w-full h-2 bg-blue-50 border border-blue-100 rounded-full overflow-hidden">
                    <div className="h-full bg-blue-600 rounded-full" style={{ width: `${Math.min(progress, 100)}%` }} />
                  </div>
                  <div className="flex justify-between text-[10px] text-slate-400 font-bold">
                    <span>{progress.toFixed(0)}% Pledged</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      Active Escrow
                    </span>
                  </div>
                </div>

                {/* Sub-goals splits preview */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {camp.subGoals.map((sg) => (
                    <span key={sg.id} className="text-[9px] px-2 py-0.5 bg-blue-50 border border-blue-200 rounded text-blue-900 font-bold shadow-sm">
                      {sg.name}: {sg.percentage}%
                    </span>
                  ))}
                </div>

                {/* Navigation CTA */}
                <Link
                  href={`/donor/donate/${camp.id}`}
                  className="w-full text-center bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 rounded-[12px] text-xs transition-all mt-auto flex items-center justify-center gap-1.5 uppercase tracking-wider shadow-sm hover:shadow"
                >
                  <span>Donate</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
