"use client";

import React from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useMockData, UserRole } from "@/context/MockDataContext";
import { 
  Heart, 
  Settings, 
  Shield, 
  BarChart3, 
  ArrowRight,
  Sparkles
} from "lucide-react";
import { motion } from "framer-motion";

export default function RoleSelectorPage() {
  const { setRole } = useMockData();
  const router = useRouter();

  const options = [
    {
      role: "ngo" as UserRole,
      title: "NGO Admin",
      desc: "Onboard with SSM checks, configure campaign details, specify budgets, and publish verification outcomes.",
      href: "/ngo",
      icon: Settings,
      color: "border-blue-200 hover:border-blue-500",
      iconBg: "bg-blue-500 text-white",
      badge: "NGO Workspace"
    },
    {
      role: "admin" as UserRole,
      title: "Super Admin",
      desc: "Review campaign registrations, analyze AI audit logs, override exceptions, and manage trust protocols.",
      href: "/admin",
      icon: Shield,
      color: "border-purple-200 hover:border-purple-500",
      iconBg: "bg-purple-500 text-white",
      badge: "Admin Desk"
    },
    {
      role: "donor" as UserRole,
      title: "Donor",
      desc: "Browse verified campaigns, customize donation splitting preferences, and see impact in real-time.",
      href: "/donor",
      icon: Heart,
      color: "border-teal-200 hover:border-teal-500",
      iconBg: "bg-teal-500 text-white",
      badge: "Donor Directory"
    },
    {
      role: "donor" as UserRole, // Impact is public, can keep role as donor or any
      title: "Impact Dashboard",
      desc: "View verified campaign delivery metrics, AI-audited spend summaries, and publish transparent impact reports to the public ledger.",
      href: "/impact",
      icon: BarChart3,
      color: "border-emerald-200 hover:border-emerald-500",
      iconBg: "bg-emerald-500 text-white",
      badge: "Public Ledger"
    }
  ];

  const handleSelectRole = (role: UserRole, href: string) => {
    setRole(role);
    router.push(href);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-6 py-12 md:py-24 max-w-5xl mx-auto gap-8 md:gap-12">
      {/* Header */}
      <div className="text-center flex flex-col items-center gap-3 max-w-2xl">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-250 text-blue-800 text-[10px] font-bold uppercase tracking-wider"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Select Sandbox Role</span>
        </motion.div>
        
        <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-slate-900 via-blue-900 to-teal-800 bg-clip-text text-transparent leading-tight mt-1">
          Explore the AidWise Protocol
        </h1>
        <p className="text-sm text-slate-500 max-w-lg leading-relaxed font-medium mt-1">
          Select a sandbox role below to explore different workflows of the trust protocol, or go straight to the public impact dashboard.
        </p>
      </div>

      {/* Grid options */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full mt-2">
        {options.map((opt, idx) => {
          const Icon = opt.icon;
          return (
            <motion.div
              key={opt.title}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * idx }}
              className={`rounded-2xl border bg-white p-6 md:p-8 flex flex-col justify-between hover:shadow-xl transition-all group relative overflow-hidden ${opt.color}`}
            >
              <div>
                <div className="flex items-start justify-between">
                  <div className={`p-3 rounded-xl shadow-sm ${opt.iconBg}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-[9px] font-bold bg-slate-50 border border-slate-200 text-slate-500 px-2 py-0.5 rounded-md uppercase tracking-wider">
                    {opt.badge}
                  </span>
                </div>

                <h3 className="font-extrabold text-lg md:text-xl text-slate-900 mt-5 group-hover:text-blue-600 transition-colors">
                  {opt.title}
                </h3>
                
                <p className="text-xs md:text-sm text-slate-600 font-medium leading-relaxed mt-2.5">
                  {opt.desc}
                </p>
              </div>

              <div className="mt-8 border-t border-slate-100 pt-4 flex items-center justify-end">
                <button
                  onClick={() => handleSelectRole(opt.role, opt.href)}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 hover:text-blue-700 transition-colors uppercase tracking-wider group bg-transparent border-0 cursor-pointer"
                >
                  <span>Enter {opt.title}</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Bottom link to homepage */}
      <Link href="/" className="text-xs font-bold text-slate-400 hover:text-slate-700 transition-colors uppercase tracking-widest mt-4">
        ← Back to Storyboard Homepage
      </Link>
    </div>
  );
}
