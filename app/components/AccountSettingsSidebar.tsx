"use client";

import { Bell, Mail, Settings, User } from "lucide-react";
import Link from "next/link";

const accountSettingsLinks = [
  {
    label: "My Profile",
    href: "/Settings",
    icon: User,
  },
  {
    label: "Email and Auth",
    href: "/Settings/Email-and-Auth",
    icon: Mail,
  },
  {
    label: "Settings",
    href: "/Settings/Settings",
    icon: Settings,
  },
];

export default function AccountSettingsSidebar() {
  return (
    <aside className="rounded-lg border border-zinc-800 bg-zinc-900 p-4 shadow-sm shadow-black/20">
      <h2 className="px-2 text-sm font-semibold uppercase tracking-wide text-zinc-500">
        Account
      </h2>

      <nav className="mt-4 space-y-1">
        {accountSettingsLinks.map((item) => {
          const Icon = item.icon;

          return (
            <Link
              key={item.label}
              href={item.href}
              className="flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-zinc-400 hover:bg-zinc-800 hover:text-zinc-100"
            >
              <Icon className="h-4 w-4" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
