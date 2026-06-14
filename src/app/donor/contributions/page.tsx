"use client";

import React, { useMemo, useState } from "react";
import { useMockData } from "@/context/MockDataContext";
import { Heart, FileDown, CheckCircle2, Search, ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function DonorContributionsPage() {
  const { campaigns } = useMockData();
  const [searchQuery, setSearchQuery] = useState("");
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");

  // Gather all donations across campaigns
  const donations = useMemo(() => {
    const list: Array<{
      id: string;
      campaignId: string;
      campaignTitle: string;
      donorName: string;
      amount: number;
      date: string;
      channel: string;
      status: string;
      paymentReference: string;
      taxExemptionRequired: boolean;
    }> = [];

    campaigns.forEach((c) => {
      c.donationList.forEach((d) => {
        list.push({
          id: d.id,
          campaignId: d.campaignId,
          campaignTitle: c.title,
          donorName: d.donorName,
          amount: d.amount,
          date: d.date,
          channel: d.channel,
          status: d.status,
          paymentReference: d.paymentReference,
          taxExemptionRequired: d.taxExemptionRequired
        });
      });
    });

    // Sort by date descending
    return list.sort((a, b) => b.date.localeCompare(a.date));
  }, [campaigns]);

  // Aggregate stats
  const stats = useMemo(() => {
    let totalContributed = 0;
    let taxExemptTotal = 0;
    const uniqueCampaigns = new Set<string>();

    donations.forEach((d) => {
      totalContributed += d.amount;
      if (d.taxExemptionRequired) {
        taxExemptTotal += d.amount;
      }
      uniqueCampaigns.add(d.campaignId);
    });

    return {
      totalContributed,
      taxExemptTotal,
      campaignsCount: uniqueCampaigns.size
    };
  }, [donations]);

  // Filter donations by search query
  const filteredDonations = useMemo(() => {
    if (!searchQuery.trim()) return donations;
    return donations.filter(
      (d) =>
        d.campaignTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
        d.paymentReference.toLowerCase().includes(searchQuery.toLowerCase()) ||
        d.donorName.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [donations, searchQuery]);

  const handleDownloadReceipt = (ref: string) => {
    setToastMessage(`Mock Receipt PDF for reference ${ref} downloaded successfully!`);
    setShowToast(true);
    setTimeout(() => {
      setShowToast(false);
    }, 3500);
  };

  const formatChannel = (channel: string) => {
    switch (channel) {
      case "ONLINE_FPX":
        return "FPX Online Banking";
      case "ONLINE_CARD":
        return "Credit/Debit Card";
      case "OFFLINE_CASH":
        return "Offline Cash Intake";
      case "OFFLINE_QR":
        return "DuitNow QR Pay";
      default:
        return channel;
    }
  };

  return (
    <div className="p-6 md:p-10 flex flex-col gap-8 max-w-5xl mx-auto font-sans text-slate-900 relative">
      {/* Toast Notification */}
      {showToast && (
        <div className="fixed top-6 right-6 z-50 bg-teal-600 text-white border border-teal-500 shadow-2xl px-4 py-3.5 rounded-xl flex items-center gap-2.5 animate-bounce">
          <CheckCircle2 className="w-5 h-5 text-white shrink-0" />
          <div className="flex flex-col">
            <span className="text-xs font-bold font-sans">Document Download Complete</span>
            <span className="text-[10px] text-teal-100 font-medium">{toastMessage}</span>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-slate-100 pb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Heart className="w-5 h-5 text-teal-605 animate-pulse" />
            <span className="text-[10px] font-bold uppercase tracking-widest text-teal-600">Donor Account Workspace</span>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight bg-gradient-to-r from-slate-900 via-teal-900 to-blue-900 bg-clip-text text-transparent">
            My Contributions
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            View transaction references, tax-exemption receipts, and details of donations pledged.
          </p>
        </div>
        <Link
          href="/donor"
          className="inline-flex items-center gap-1.5 px-4 py-2 bg-white hover:bg-slate-50 border border-slate-200 text-xs font-bold rounded-xl text-slate-700 transition-colors h-fit uppercase tracking-wider"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Browse Campaigns</span>
        </Link>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-2xl border border-slate-200 bg-white shadow-sm flex flex-col gap-1.5 hover:shadow-md transition-shadow">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Total Contributed</span>
          <span className="text-3xl font-black text-slate-900">RM {stats.totalContributed.toLocaleString()}</span>
          <span className="text-[10px] text-slate-500 font-semibold border-t border-slate-100 pt-2 mt-1">
            Total active & escrow funds
          </span>
        </div>

        <div className="p-6 rounded-2xl border border-slate-200 bg-white shadow-sm flex flex-col gap-1.5 hover:shadow-md transition-shadow">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Tax-Exempt Donations</span>
          <span className="text-3xl font-black text-teal-600">RM {stats.taxExemptTotal.toLocaleString()}</span>
          <span className="text-[10px] text-slate-500 font-semibold border-t border-slate-100 pt-2 mt-1">
            Eligible for LHDN CP8 deduction
          </span>
        </div>

        <div className="p-6 rounded-2xl border border-slate-200 bg-white shadow-sm flex flex-col gap-1.5 hover:shadow-md transition-shadow">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Campaigns Supported</span>
          <span className="text-3xl font-black text-blue-600">{stats.campaignsCount}</span>
          <span className="text-[10px] text-slate-500 font-semibold border-t border-slate-100 pt-2 mt-1">
            Distinct projects backed
          </span>
        </div>
      </div>

      {/* Search and Table block */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden flex flex-col">
        {/* Search bar */}
        <div className="p-4 border-b border-slate-200 bg-slate-50 flex items-center justify-between gap-4">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search by campaign title or ID..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 pr-4 py-2 w-full text-xs font-semibold rounded-lg border border-slate-200 bg-white placeholder-slate-400 text-slate-800 focus:outline-none focus:border-teal-500"
            />
          </div>
          <span className="text-[10px] font-bold text-slate-450 uppercase tracking-wider">
            Showing {filteredDonations.length} records
          </span>
        </div>

        {/* Donations Table */}
        <div className="overflow-x-auto">
          {filteredDonations.length === 0 ? (
            <div className="py-12 text-center flex flex-col items-center justify-center text-slate-400 gap-2">
              <Heart className="w-10 h-10 text-slate-300" />
              <span className="text-xs font-bold">No contributions found.</span>
              <span className="text-[10px] text-slate-400">Pledge a donation to start building your ledger history!</span>
            </div>
          ) : (
            <table className="w-full text-left border-collapse text-xs font-medium">
              <thead>
                <tr className="bg-slate-50 text-[10px] font-bold text-slate-400 uppercase tracking-wider border-b border-slate-200">
                  <th className="px-6 py-4">Campaign Title</th>
                  <th className="px-6 py-4">Pledge Date</th>
                  <th className="px-6 py-4">Amount</th>
                  <th className="px-6 py-4">Channel</th>
                  <th className="px-6 py-4">Reference ID</th>
                  <th className="px-6 py-4 text-center">Receipt (CP8)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredDonations.map((d) => (
                  <tr key={d.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-6 py-4 font-bold text-slate-900 max-w-xs truncate">{d.campaignTitle}</td>
                    <td className="px-6 py-4 text-slate-500">{d.date}</td>
                    <td className="px-6 py-4 font-bold text-slate-900">RM {d.amount.toLocaleString()}</td>
                    <td className="px-6 py-4 text-slate-500">{formatChannel(d.channel)}</td>
                    <td className="px-6 py-4 font-mono text-slate-500 text-[10px]">{d.paymentReference}</td>
                    <td className="px-6 py-4 text-center">
                      {d.taxExemptionRequired ? (
                        <button
                          onClick={() => handleDownloadReceipt(d.paymentReference)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-teal-50 hover:bg-teal-100 text-teal-700 font-bold border border-teal-200 rounded-lg transition-colors text-[10px] uppercase tracking-wider mx-auto"
                        >
                          <FileDown className="w-3.5 h-3.5 text-teal-600" />
                          <span>PDF</span>
                        </button>
                      ) : (
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                          Not Claimed
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
