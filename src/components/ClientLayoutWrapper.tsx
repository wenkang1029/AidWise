"use client";

import React, { useEffect } from "react";
import { usePathname } from "next/navigation";
import Sidebar from "@/components/Sidebar";
import RoleSwitcher from "@/components/RoleSwitcher";
import { useMockData } from "@/context/MockDataContext";

// Pages that get the full sidebar layout
const SIDEBAR_PATHS = ["/ngo", "/donor", "/admin", "/impact"];

export default function ClientLayoutWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { setRole } = useMockData();

  // Sync role from path
  useEffect(() => {
    if (!pathname) return;
    if (pathname.startsWith("/ngo")) setRole("ngo");
    else if (pathname.startsWith("/donor")) setRole("donor");
    else if (pathname.startsWith("/admin")) setRole("admin");
  }, [pathname, setRole]);

  // Show sidebar on any role page or impact page
  const showSidebar = SIDEBAR_PATHS.some(
    (p) => pathname === p || pathname?.startsWith(p + "/")
  );

  return (
    <>
      {showSidebar && <Sidebar />}

      <main
        className={`flex-1 min-w-0 flex flex-col relative min-h-screen ${
          showSidebar ? "pb-20 md:pb-0" : "pb-0"
        }`}
      >
        {children}
      </main>

      {/* Floating role switcher — always visible */}
      <RoleSwitcher />
    </>
  );
}
