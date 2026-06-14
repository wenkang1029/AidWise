"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useMockData } from "@/context/MockDataContext";
import { Sparkles, FileText, Upload, CheckCircle2, Loader2, ArrowLeft, Trash2, Image as ImageIcon } from "lucide-react";
import Link from "next/link";

export default function PublishReportPage() {
  const router = useRouter();
  const { campaigns, publishImpactReport } = useMockData();

  const [selectedCampaignId, setSelectedCampaignId] = useState("");
  const [notes, setNotes] = useState("");
  const [uploadedPhotos, setUploadedPhotos] = useState<string[]>([]);
  
  // Simulation states
  const [isPublishing, setIsPublishing] = useState(false);
  const [publishStep, setPublishStep] = useState<"idle" | "auditing" | "recording" | "success">("idle");

  const handleLoadSamples = () => {
    setUploadedPhotos([
      "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=400",
      "https://images.unsplash.com/photo-1509099836639-18ba1795216d?auto=format&fit=crop&q=80&w=400"
    ]);
  };

  const handleRemovePhoto = (index: number) => {
    setUploadedPhotos(prev => prev.filter((_, idx) => idx !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCampaignId || !notes) {
      alert("Please fill in all details.");
      return;
    }
    if (uploadedPhotos.length === 0) {
      alert("Please upload field photos (or use 'Load Sample Field Photos').");
      return;
    }

    setIsPublishing(true);
    setPublishStep("auditing");

    // Phase 1: Simulate Gemini AI validation
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setPublishStep("recording");

    // Phase 2: Simulate recording to public ledger
    await new Promise((resolve) => setTimeout(resolve, 1200));

    // Publish to state. Pass a mock default number (e.g. 120) for familiesHelped under the hood.
    publishImpactReport(selectedCampaignId, {
      familiesHelped: 120, 
      photos: uploadedPhotos,
      notes: notes
    });

    setPublishStep("success");
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // Redirect to public ledger
    router.push("/impact");
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-6 font-sans text-slate-900">
      {/* Back button */}
      <div className="max-w-4xl mx-auto mb-4">
        <Link
          href="/ngo"
          className="inline-flex items-center gap-2 text-xs font-bold text-slate-400 hover:text-blue-600 transition-colors uppercase tracking-widest"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Dashboard
        </Link>
      </div>

      <div className="max-w-4xl mx-auto bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        {/* Banner header */}
        <div className="bg-gradient-to-r from-blue-600 to-teal-600 p-5 text-white">
          <div className="flex items-center gap-2 mb-1">
            <Sparkles className="w-4 h-4 text-teal-200 animate-pulse" />
            <span className="text-[10px] font-bold uppercase tracking-widest text-teal-100">NGO Impact Console</span>
          </div>
          <h1 className="text-xl font-extrabold tracking-tight">Publish Social Impact Milestone</h1>
          <p className="text-xs text-blue-100 mt-0.5">
            Log SSM/AI audited outcome completions. Verified milestones are recorded dynamically to the public Social Impact Ledger.
          </p>
        </div>

        {/* Form Body / Simulation Overlay */}
        <div className="p-5 md:p-6 relative">
          {isPublishing ? (
            <div className="py-12 flex flex-col items-center justify-center text-center gap-6">
              {publishStep === "auditing" && (
                <>
                  <Loader2 className="w-12 h-12 text-blue-600 animate-spin" />
                  <div className="flex flex-col gap-1">
                    <span className="text-sm font-bold">Verifying Campaign Balance Sheet...</span>
                    <span className="text-xs text-slate-400">Gemini AI is scanning invoice matching confidence and SSM registries.</span>
                  </div>
                </>
              )}

              {publishStep === "recording" && (
                <>
                  <Loader2 className="w-12 h-12 text-teal-600 animate-spin" />
                  <div className="flex flex-col gap-1">
                    <span className="text-sm font-bold">Logging Entry to Public Impact Ledger...</span>
                    <span className="text-xs text-slate-400">Immutably registering audited outcomes and media files.</span>
                  </div>
                </>
              )}

              {publishStep === "success" && (
                <>
                  <div className="w-12 h-12 rounded-full bg-teal-50 border border-teal-200 flex items-center justify-center text-teal-600 animate-bounce">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="text-sm font-bold text-teal-700">Milestone Published Successfully!</span>
                    <span className="text-xs text-slate-400">Redirecting to the Social Impact Ledger workspace...</span>
                  </div>
                </>
              )}
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-2 gap-6 text-xs font-semibold">
              {/* Left Column: Campaign Select & Photo Uploader */}
              <div className="flex flex-col gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Select Target Campaign</label>
                  <select
                    required
                    value={selectedCampaignId}
                    onChange={(e) => setSelectedCampaignId(e.target.value)}
                    className="px-3 py-2.5 rounded-lg border border-slate-200 bg-white text-slate-900 font-medium focus:outline-none focus:border-blue-500"
                  >
                    <option value="">-- Choose Campaign --</option>
                    {campaigns.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.title} (Raised: RM {c.raisedAmount.toLocaleString()})
                      </option>
                    ))}
                  </select>
                </div>

                {/* Mock Photo Uploader */}
                <div className="flex flex-col gap-1.5 flex-1 justify-center">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Upload Field Photos</label>
                  
                  {uploadedPhotos.length === 0 ? (
                    <div className="border-2 border-dashed border-slate-200 rounded-xl p-5 flex flex-col items-center justify-center text-center gap-3 bg-slate-50 hover:bg-slate-100/50 transition-colors h-full min-h-[160px]">
                      <div className="p-2.5 rounded-full bg-slate-100 text-slate-400">
                        <ImageIcon className="w-5 h-5" />
                      </div>
                      <div className="flex flex-col gap-0.5">
                        <span className="text-xs font-bold text-slate-700">Drag & drop images here, or click to browse</span>
                        <span className="text-[10px] text-slate-400 font-medium">Supports PNG, JPG (max 5MB)</span>
                      </div>
                      <button
                        type="button"
                        onClick={handleLoadSamples}
                        className="px-4 py-2 border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-bold rounded-lg transition-colors text-[10px] uppercase tracking-wider shadow-sm mt-1"
                      >
                        Load Sample Field Photos
                      </button>
                    </div>
                  ) : (
                    <div className="border border-slate-200 rounded-xl p-4 bg-slate-50 flex flex-col gap-3 h-full justify-between">
                      <div className="grid grid-cols-2 gap-3">
                        {uploadedPhotos.map((photo, index) => (
                          <div key={index} className="relative h-20 rounded-lg overflow-hidden border border-slate-200 bg-white shadow-inner group">
                            <img
                              src={photo}
                              alt="Uploaded field photo preview"
                              className="w-full h-full object-cover"
                            />
                            <button
                              type="button"
                              onClick={() => handleRemovePhoto(index)}
                              className="absolute top-2 right-2 p-1.5 bg-black/60 hover:bg-red-600 text-white rounded-full transition-colors backdrop-blur-sm"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ))}
                      </div>
                      <div className="flex justify-end">
                        <button
                          type="button"
                          onClick={() => setUploadedPhotos([])}
                          className="text-[10px] font-bold text-slate-400 hover:text-red-600 uppercase tracking-wider transition-colors"
                        >
                          Reset Uploaded Photos
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Right Column: spend summary & Submit */}
              <div className="flex flex-col gap-4 justify-between h-full">
                <div className="flex flex-col gap-1.5 flex-1">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">SSM & AI-Audited Spend Summary</label>
                  <textarea
                    required
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Explain deliverable distribution and matching vendors..."
                    className="px-3 py-2.5 rounded-lg border border-slate-200 bg-white text-slate-900 font-medium focus:outline-none focus:border-blue-500 resize-none leading-relaxed flex-1 min-h-[160px]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-md hover:shadow-lg transition-all uppercase tracking-wider text-xs mt-2"
                >
                  Log to Immutable Impact Ledger
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
