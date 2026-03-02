"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, History, PlusCircle, Settings, Zap } from "lucide-react";

export default function MobileNav() {
  const pathname = usePathname();

  const navItems = [
    { label: "Home", icon: Home, href: "/dashboard" },
    { label: "History", icon: History, href: "/history" },
    { label: "Generate", icon: PlusCircle, href: "/generate", primary: true },
    { label: "Pro", icon: Zap, href: "/pricing" },
    { label: "Account", icon: Settings, href: "/settings" },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-slate-200 px-4 pb-safe-area pt-2 flex justify-between items-center h-20 shadow-[0_-4px_10px_rgba(0,0,0,0.05)]">
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = pathname === item.href;
        
        if (item.primary) {
          return (
            <Link key={item.href} href={item.href} className="relative -top-6">
              <div className="bg-primary p-4 rounded-full shadow-lg shadow-primary/40 text-white transform active:scale-90 transition-transform">
                <Icon size={28} />
              </div>
            </Link>
          );
        }

        return (
          <Link key={item.href} href={item.href} className="flex flex-col items-center justify-center space-y-1 w-12 group">
            <Icon size={24} className={isActive ? "text-primary" : "text-slate-400 group-active:text-primary"} />
            <span className={`text-[10px] font-medium ${isActive ? "text-primary" : "text-slate-400"}`}>
              {item.label}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
