"use client";

import React, { useState } from "react";
import { useMockData, UserRole } from "@/context/MockDataContext";
import { Shield, User, Heart, Settings, RefreshCw } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";

export default function RoleSwitcher() {
  const { role, setRole, resetAllData } = useMockData();
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [showNotification, setShowNotification] = useState(false);
  const [notificationMsg, setNotificationMsg] = useState("");
  const [isMinimized, setIsMinimized] = useState(false);

  const roles: Array<{ name: UserRole; label: string; icon: any; color: string; desc: string }> = [
    {
      name: "ngo",
      label: "NGO Admin",
      icon: Settings,
      color: "text-blue-600 bg-white border border-blue-300 shadow-sm",
      desc: "Create campaigns, upload budgets, and request disbursements."
    },
    {
      name: "donor",
      label: "Donor",
      icon: Heart,
      color: "text-teal-600 bg-white border border-teal-300 shadow-sm",
      desc: "Browse campaigns, customize allocation, donate, and check receipts."
    },
    {
      name: "admin",
      label: "Super-Admin",
      icon: Shield,
      color: "text-purple-600 bg-white border border-purple-300 shadow-sm",
      desc: "Approve campaigns, review locks, and override AI decisions."
    }
  ];

  const handleRoleSelect = (newRole: UserRole, label: string) => {
    setRole(newRole);
    setIsOpen(false);
    
    // Redirect to corresponding role prefix dashboard page
    if (newRole === "ngo") {
      router.push("/ngo");
    } else if (newRole === "donor") {
      router.push("/donor");
    } else if (newRole === "admin") {
      router.push("/admin");
    }

    setNotificationMsg(`Switched view to ${label}`);
    setShowNotification(true);
    setTimeout(() => setShowNotification(false), 3000);
  };

  const handleReset = () => {
    if (confirm("Are you sure you want to reset all mock data to defaults?")) {
      resetAllData();
      setIsOpen(false);
      setNotificationMsg("All prototype data reset to defaults.");
      setShowNotification(true);
      setTimeout(() => {
        setShowNotification(false);
        window.location.reload();
      }, 1000);
    }
  };

  return (
    <>
      {/* Floating Pill Trigger / Draggable Container */}
      <motion.div
        drag
        dragMomentum={false}
        dragElastic={0.05}
        className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2 cursor-grab active:cursor-grabbing select-none"
      >
        <AnimatePresence>
          {showNotification && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white text-slate-850 text-[10px] px-2.5 py-1.5 rounded-lg shadow-xl flex items-center gap-1.5 border border-blue-200"
            >
              <div className="w-1.5 h-1.5 rounded-full bg-teal-500 animate-pulse" />
              {notificationMsg}
            </motion.div>
          )}
        </AnimatePresence>

        {isMinimized ? (
          <motion.button
            key="minimized-bubble"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            onClick={() => setIsMinimized(false)}
            className="w-11 h-11 bg-white hover:bg-blue-50 border border-blue-500/40 rounded-full flex items-center justify-center shadow-2xl transition-all group shrink-0"
            title="Expand Role Switcher (Drag to move)"
          >
            {role === "ngo" && <Settings className="w-5 h-5 text-blue-600 animate-[spin_12s_linear_infinite]" />}
            {role === "donor" && <Heart className="w-5 h-5 text-teal-600 fill-teal-50" />}
            {role === "admin" && <Shield className="w-5 h-5 text-purple-600" />}
          </motion.button>
        ) : (
          <motion.div
            key="expanded-pill"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            className="flex items-center gap-1.5"
          >
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="flex items-center gap-2 bg-white hover:bg-blue-50 text-slate-800 px-4 py-2.5 rounded-full shadow-2xl transition-all duration-300 border border-blue-500/35 group font-bold"
            >
              {role === "ngo" && <Settings className="w-4 h-4 text-blue-600" />}
              {role === "donor" && <Heart className="w-4 h-4 text-teal-600" />}
              {role === "admin" && <Shield className="w-4 h-4 text-purple-600" />}
              <span className="text-xs font-bold uppercase tracking-wider">
                Role: {role === "ngo" ? "NGO" : role === "donor" ? "Donor" : "Admin"}
              </span>
              <span className="text-[10px] bg-blue-50 text-blue-650 px-1.5 py-0.5 rounded-md font-mono transition-transform duration-300 group-hover:rotate-180">
                ▲
              </span>
            </button>
            <button
              onClick={() => setIsMinimized(true)}
              className="w-7 h-7 bg-slate-100 hover:bg-slate-200 border border-slate-200 rounded-full flex items-center justify-center text-slate-500 hover:text-slate-800 transition-colors shadow-sm font-bold text-xs cursor-pointer"
              title="Minimize Switcher"
            >
              ✕
            </button>
          </motion.div>
        )}

        {/* Backdrop for close */}
        {isOpen && (
          <div
            className="fixed inset-0 z-40 bg-transparent"
            onClick={() => setIsOpen(false)}
          />
        )}

        {/* Panel Menu */}
        <AnimatePresence>
          {isOpen && !isMinimized && (
            <motion.div
              initial={{ opacity: 0, y: 15, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              className="relative z-50 w-72 bg-white rounded-2xl shadow-2xl border border-blue-200 p-4 flex flex-col gap-3"
            >
              <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                <span className="text-xs font-bold text-slate-600 uppercase tracking-wider">
                  Prototype Role Switcher
                </span>
                <button
                  onClick={handleReset}
                  title="Reset Prototype Data"
                  className="p-1 hover:bg-red-50 rounded text-slate-500 hover:text-red-600 transition-colors cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="flex flex-col gap-2">
                {roles.map((r) => {
                  const Icon = r.icon;
                  const isActive = role === r.name;
                  return (
                    <button
                      key={r.name}
                      onClick={() => handleRoleSelect(r.name, r.label)}
                      className={`flex items-start gap-3 p-2.5 rounded-xl text-left transition-all duration-200 cursor-pointer ${
                        isActive
                          ? "bg-blue-50 border border-blue-200"
                          : "hover:bg-slate-50 border border-transparent"
                      }`}
                    >
                      <div className={`p-1.5 rounded-lg shrink-0 ${r.color}`}>
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="flex flex-col gap-0.5">
                        <div className="flex items-center gap-1.5">
                          <span className="text-sm font-semibold text-slate-800">
                            {r.label}
                          </span>
                          {isActive && (
                            <span className="w-1.5 h-1.5 rounded-full bg-teal-500 animate-ping" />
                          )}
                        </div>
                        <span className="text-[10px] text-slate-600 leading-tight">
                          {r.desc}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="text-[10px] text-slate-700 italic text-center bg-blue-50/50 p-2 rounded-lg border border-blue-100">
                💡 Drag this switcher anywhere on screen to get it out of your way!
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </>
  );
}
