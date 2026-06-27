"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
// import { BarChart2, File, LayoutDashboard, Package, Plus, Settings } from "lucide-react";
import Image from "next/image";


const navigationItems = [
  { label: "Dashboard", href: "/Dashboard", icon: "/layout-dashboard.svg" },
  { label: "Inventory", href: "/Inventory", icon: "/shelving-unit.svg"  },
  { label: "Add Product", href: "/Add-Product", icon: '/plus.svg'  },
  { label: "Settings", href: "/Settings", icon: '/settings.svg'  },
];

export default function Navigation() {
  const pathname = usePathname();


  return (
    <aside className="border-r border-zinc-800 bg-zinc-950 p-6">
      <h1 className="text-xl font-bold text-white">StockTrack</h1>

      <nav className="mt-8 space-y-2">
        {navigationItems.map((item) => {
          const isActive = item.href !== "#" && pathname === item.href;

          return (
            <Link
              key={item.label}
              href={item.href}
              className={
                isActive
                  ? "flex items-center gap-3 rounded-md bg-zinc-800 px-3 py-2 text-sm font-medium text-white shadow-sm shadow-black/20"
                  : "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-zinc-400 hover:bg-zinc-900 hover:text-zinc-100 "
              }
            >
                <Image
                  className="invert"
                  src={item.icon} 
                  alt="logo"
                  width={20}
                  height={20}
                  priority
              />
              <span  >{item.label}</span> 
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
