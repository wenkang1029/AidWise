"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  Home,
  BarChart3,
  CheckCircle,
  FolderHeart,
  FileCheck,
  Heart,
  Shield,
  LayoutDashboard,
  Coins,
  AlertTriangle,
  Receipt,
  FileText
} from "lucide-react";

const NAV_SECTIONS = [
  {
    role: "ngo" as const,
    label: "NGO Admin",
    color: "text-blue-600",
    dotColor: "bg-blue-500",
    items: [
      { href: "/ngo", label: "Dashboard", icon: LayoutDashboard },
      { href: "/ngo/verification", label: "KYB Verification", icon: CheckCircle },
      { href: "/ngo/campaign", label: "Campaign Builder", icon: FolderHeart },
      { href: "/ngo/disbursement", label: "Fund Disbursement", icon: Receipt },
      { href: "/ngo/batch-entry", label: "Batch Cash Entry", icon: Coins },
      { href: "/ngo/publish-report", label: "Publish Report", icon: FileText },
    ],
  },
  {
    role: "donor" as const,
    label: "Donor",
    color: "text-teal-600",
    dotColor: "bg-teal-500",
    items: [
      { href: "/donor", label: "Browse Campaigns", icon: Heart },
      { href: "/donor/contributions", label: "My Contributions", icon: FileCheck },
    ],
  },
  {
    role: "admin" as const,
    label: "Super-Admin",
    color: "text-purple-600",
    dotColor: "bg-purple-500",
    items: [
      { href: "/admin", label: "Admin Dashboard", icon: Shield },
      { href: "/admin/kyb", label: "NGO KYB Reviews", icon: CheckCircle },
      { href: "/admin/campaigns", label: "Campaign Approvals", icon: FolderHeart },
      { href: "/admin/audit", label: "Override Flagged Audits", icon: AlertTriangle },
    ],
  },
];

const PUBLIC_NAV = [
  { href: "/", label: "Home", icon: Home },
  { href: "/demo", label: "Demo Flow", icon: BarChart3 },
  { href: "/impact", label: "Impact Ledger", icon: BarChart3 },
];

export default function Sidebar() {
  const pathname = usePathname();

  const activeSection =
    pathname?.startsWith("/ngo") ? "ngo" :
    pathname?.startsWith("/donor") ? "donor" :
    pathname?.startsWith("/admin") ? "admin" :
    null;

  const isActive = (href: string) => {
    if (href === "/" || href === "/ngo" || href === "/admin" || href === "/donor") {
      return pathname === href;
    }
    return pathname?.startsWith(href);
  };

  // Determine mobile bottom nav items based on activeSection
  const mobileNavItems = React.useMemo(() => {
    if (activeSection === "ngo") {
      return [
        { href: "/ngo", label: "Dashboard", icon: LayoutDashboard },
        { href: "/ngo/campaign", label: "Campaign", icon: FolderHeart },
        { href: "/ngo/disbursement", label: "Disburse", icon: Receipt },
        { href: "/ngo/batch-entry", label: "Batch Entry", icon: Coins },
        { href: "/ngo/publish-report", label: "Publish", icon: FileText },
      ];
    }
    if (activeSection === "donor") {
      return [
        { href: "/", label: "Home", icon: Home },
        { href: "/donor", label: "Browse", icon: Heart },
        { href: "/donor/contributions", label: "Contributions", icon: FileCheck },
        { href: "/impact", label: "Impact", icon: BarChart3 },
      ];
    }
    if (activeSection === "admin") {
      return [
        { href: "/admin", label: "Dashboard", icon: Shield },
        { href: "/admin/kyb", label: "KYB Review", icon: CheckCircle },
        { href: "/admin/campaigns", label: "Campaigns", icon: FolderHeart },
        { href: "/admin/audit", label: "Audits", icon: AlertTriangle },
        { href: "/", label: "Home", icon: Home },
      ];
    }
    // Default / public navigation
    return [
      { href: "/", label: "Home", icon: Home },
      { href: "/demo", label: "Demo Flow", icon: BarChart3 },
      { href: "/impact", label: "Impact", icon: BarChart3 },
      { href: "/donor", label: "Donate", icon: Heart },
    ];
  }, [activeSection]);

  const activeColor = React.useMemo(() => {
    if (activeSection === "ngo") return "text-blue-600";
    if (activeSection === "donor") return "text-teal-600";
    if (activeSection === "admin") return "text-purple-600";
    return "text-blue-600";
  }, [activeSection]);

  return (
    <>
      {/* ── Desktop Sidebar ─────────────────────────────── */}
      <aside className="hidden md:flex flex-col w-64 bg-white border-r border-slate-200 shrink-0 h-screen sticky top-0 shadow-sm">

        {/* Brand */}
        <div className="px-5 py-4 border-b border-slate-100 flex items-center gap-2.5">
          <Image
            src="/aidwise-logo.png"
            alt="AidWise"
            width={32}
            height={32}
            className="rounded-lg object-contain shrink-0"
          />
          <div className="leading-none">
            <div>
              <span className="text-lg font-bold tracking-tight text-slate-900">Aid</span>
              <span className="text-lg font-bold tracking-tight text-teal-600">Wise</span>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-4 flex flex-col gap-0.5 overflow-y-auto no-scrollbar">

          {/* Public links */}
          <div className="flex flex-col gap-0.5 mb-3">
            {PUBLIC_NAV.map(({ href, label, icon: Icon }) => (
              <Link
                key={href}
                href={href}
                className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                  isActive(href)
                    ? "bg-slate-100 text-slate-900 font-semibold"
                    : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{label}</span>
              </Link>
            ))}
          </div>

          {/* Role sections */}
          {NAV_SECTIONS.map((section) => {
            const isActiveSection = activeSection === section.role;
            return (
              <div key={section.role} className="mb-3">
                <div className="flex items-center gap-2 px-3 py-1.5 mb-1">
                  <div className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                    isActiveSection ? section.dotColor : "bg-slate-300"
                  }`} />
                  <span className={`text-[10px] font-bold uppercase tracking-widest ${
                    isActiveSection ? "text-slate-700" : "text-slate-400"
                  }`}>
                    {section.label}
                  </span>
                </div>

                {section.items.map(({ href, label, icon: Icon }) => {
                  const active = isActive(href);
                  return (
                    <Link
                      key={href}
                      href={href}
                      className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all ml-3 ${
                        active
                          ? "bg-blue-50 text-blue-700 font-semibold border-l-2 border-blue-600 rounded-l-none"
                          : "text-slate-500 hover:bg-slate-50 hover:text-slate-800"
                      }`}
                    >
                      <Icon className={`w-4 h-4 shrink-0 ${active ? "text-blue-600" : "text-slate-400"}`} />
                      <span>{label}</span>
                    </Link>
                  );
                })}
              </div>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="px-5 py-4 border-t border-slate-100">
          <div className="text-[10px] text-slate-400 font-medium">Interactive Prototype v2.0</div>
        </div>
      </aside>

      {/* ── Mobile Bottom Nav ─────────────────────────────── */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-slate-200 flex items-center justify-around h-16 px-2">
        {mobileNavItems.map(({ href, label, icon: Icon }) => {
          const active = isActive(href);
          return (
            <Link
              key={href}
              href={href}
              className={`flex flex-col items-center justify-center gap-1 px-3 py-2 rounded-xl transition-colors ${
                active ? activeColor : "text-slate-400 hover:text-slate-700"
              }`}
            >
              <Icon className="w-5 h-5 shrink-0" />
              <span className="text-[9px] font-bold tracking-tight">{label}</span>
            </Link>
          );
        })}
      </nav>
    </>
  );
}
