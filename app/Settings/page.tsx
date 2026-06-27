"use client";

import { FormEvent, useState } from "react";
import AccountSettingsSidebar from "../components/AccountSettingsSidebar";

type SettingsForm = {
  Username: string;
  contactEmail: string;
  defaultCurrency: string;
  lowStockThreshold: string;
  reorderWindow: string;
  timezone: string;
  emailAlerts: boolean;
  weeklyReports: boolean;
  requireSku: boolean;
};

const initialSettings: SettingsForm = {
  Username: "John",
  contactEmail: "operations@stocktrack.com",
  defaultCurrency: "USD",
  lowStockThreshold: "15",
  reorderWindow: "7",
  timezone: "America/Chicago",
  emailAlerts: true,
  weeklyReports: true,
  requireSku: true,
};

export default function SettingsPage() {
  const [settings, setSettings] = useState<SettingsForm>(initialSettings);
  const [savedMessage, setSavedMessage] = useState("");

  function updateField(field: keyof SettingsForm, value: string | boolean) {
    setSettings((currentSettings) => ({
      ...currentSettings,
      [field]: value,
    }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSavedMessage("Settings saved for this example.");
  }

  return (
    <section className="px-6 py-8 lg:px-10">
      <section className="mx-auto max-w-6xl">
        <header className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight text-white">
            Settings
          </h1>
          <p className="mt-1 text-sm text-zinc-400">
            Manage workspace details, inventory defaults, and team access.
          </p>
        </header>

        <section className="grid gap-6 xl:grid-cols-[260px_1fr]">
          <aside className="space-y-6">
          <div className="xl:sticky xl:top-8 xl:self-start">
            <AccountSettingsSidebar />
          </div>
          </aside>

          <form
            onSubmit={handleSubmit}
            className="space-y-6 rounded-lg border border-zinc-800 bg-zinc-900 p-5 shadow-sm shadow-black/20"
          >
            <section id="my-profile" className="scroll-mt-8">
              <div className="border-b border-zinc-800 pb-4">
                <h2 className="font-semibold text-white">My Profile</h2>
                <p className="mt-1 text-sm text-zinc-400">
                  Change your username below.
                </p>
              </div>

               <div className="mt-5 grid gap-5 md:grid-cols-2 ">
                <label className="block">
                  <span className="mb-2 block text-sm font-medium text-zinc-300">
                    Username
                  </span>
                  <input
                    type="text"
                    value={settings.Username}
                    onChange={(event) =>
                      updateField("Username", event.target.value)
                    }
                    className="w-full rounded-md border border-zinc-700 bg-zinc-950 px-3 py-2 text-sm text-zinc-100 outline-none placeholder:text-zinc-500 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/20"
                  />
                </label>
               <label className="block">
                  <span className="mb-2 block text-sm font-medium text-zinc-300">
                    &nbsp;
                  </span>
                <div className="flex justify-end">
                <button
                  type="submit"
                  className="rounded-md bg-emerald-400 px-4 py-2 text-sm font-semibold text-zinc-950 shadow-sm shadow-emerald-950/40 hover:bg-emerald-300"
                >
                  Update Username
                </button>
                </div>
                </label>
              </div>

            </section>
                {/*

                <label className="block">
                  <span className="mb-2 block text-sm font-medium text-zinc-300">
                    Contact Email
                  </span>
                  <input
                    type="email"
                    value={settings.contactEmail}
                    onChange={(event) =>
                      updateField("contactEmail", event.target.value)
                    }
                    className="w-full rounded-md border border-zinc-700 bg-zinc-950 px-3 py-2 text-sm text-zinc-100 outline-none placeholder:text-zinc-500 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/20"
                  />
                </label>

                <label className="block">
                  <span className="mb-2 block text-sm font-medium text-zinc-300">
                    Default Currency
                  </span>
                  <select
                    value={settings.defaultCurrency}
                    onChange={(event) =>
                      updateField("defaultCurrency", event.target.value)
                    }
                    className="w-full rounded-md border border-zinc-700 bg-zinc-950 px-3 py-2 text-sm text-zinc-100 outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/20"
                  >
                    <option value="USD">USD</option>
                    <option value="CAD">CAD</option>
                    <option value="EUR">EUR</option>
                    <option value="GBP">GBP</option>
                  </select>
                </label>

                <label className="block">
                  <span className="mb-2 block text-sm font-medium text-zinc-300">
                    Timezone
                  </span>
                  <select
                    value={settings.timezone}
                    onChange={(event) =>
                      updateField("timezone", event.target.value)
                    }
                    className="w-full rounded-md border border-zinc-700 bg-zinc-950 px-3 py-2 text-sm text-zinc-100 outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/20"
                  >
                    <option value="America/Chicago">America/Chicago</option>
                    <option value="America/New_York">America/New_York</option>
                    <option value="America/Los_Angeles">
                      America/Los_Angeles
                    </option>
                    <option value="UTC">UTC</option>
                  </select>
                </label>
              </div>
            </section>

            <section id="email-auth" className="scroll-mt-8">
              <div className="border-b border-zinc-800 pb-4">
                <h2 className="font-semibold text-white">Email and Auth</h2>
                <p className="mt-1 text-sm text-zinc-400">
                  Review sign-in details and account security preferences.
                </p>
              </div>

              <div className="mt-5 grid gap-5 md:grid-cols-2">
                <label className="block">
                  <span className="mb-2 block text-sm font-medium text-zinc-300">
                    Login Email
                  </span>
                  <input
                    type="email"
                    value={settings.contactEmail}
                    onChange={(event) =>
                      updateField("contactEmail", event.target.value)
                    }
                    className="w-full rounded-md border border-zinc-700 bg-zinc-950 px-3 py-2 text-sm text-zinc-100 outline-none placeholder:text-zinc-500 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/20"
                  />
                </label>

                <label className="block">
                  <span className="mb-2 block text-sm font-medium text-zinc-300">
                    Authentication Method
                  </span>
                  <select className="w-full rounded-md border border-zinc-700 bg-zinc-950 px-3 py-2 text-sm text-zinc-100 outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/20">
                    <option>Email and password</option>
                    <option>Single sign-on</option>
                    <option>Magic link</option>
                  </select>
                </label>
              </div>
            </section>

            <section id="notifications" className="scroll-mt-8">
              <div className="border-b border-zinc-800 pb-4">
                <h2 className="font-semibold text-white">Notifications</h2>
                <p className="mt-1 text-sm text-zinc-400">
                  Choose which inventory updates should send alerts.
                </p>
              </div>

              <div className="mt-5 space-y-3">
                <label className="flex items-center justify-between gap-4 rounded-md border border-zinc-800 bg-zinc-950 p-3">
                  <span>
                    <span className="block text-sm font-medium text-zinc-200">
                      Email low-stock alerts
                    </span>
                    <span className="mt-1 block text-xs text-zinc-500">
                      Send alerts when items fall below their reorder level.
                    </span>
                  </span>
                  <input
                    type="checkbox"
                    checked={settings.emailAlerts}
                    onChange={(event) =>
                      updateField("emailAlerts", event.target.checked)
                    }
                    className="h-4 w-4 accent-emerald-400"
                  />
                </label>

                <label className="flex items-center justify-between gap-4 rounded-md border border-zinc-800 bg-zinc-950 p-3">
                  <span>
                    <span className="block text-sm font-medium text-zinc-200">
                      Weekly report digest
                    </span>
                    <span className="mt-1 block text-xs text-zinc-500">
                      Send a weekly summary of stock movement and value.
                    </span>
                  </span>
                  <input
                    type="checkbox"
                    checked={settings.weeklyReports}
                    onChange={(event) =>
                      updateField("weeklyReports", event.target.checked)
                    }
                    className="h-4 w-4 accent-emerald-400"
                  />
                </label>
              </div>
            </section>

            <section id="settings" className="scroll-mt-8">
              <div className="border-b border-zinc-800 pb-4">
                <h2 className="font-semibold text-white">Settings</h2>
                <p className="mt-1 text-sm text-zinc-400">
                  Set defaults for stock alerts and new product records.
                </p>
              </div>

              <div className="mt-5 grid gap-5 md:grid-cols-2">
                <label className="block">
                  <span className="mb-2 block text-sm font-medium text-zinc-300">
                    Low Stock Threshold
                  </span>
                  <input
                    min="0"
                    type="number"
                    value={settings.lowStockThreshold}
                    onChange={(event) =>
                      updateField("lowStockThreshold", event.target.value)
                    }
                    className="w-full rounded-md border border-zinc-700 bg-zinc-950 px-3 py-2 text-sm text-zinc-100 outline-none placeholder:text-zinc-500 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/20"
                  />
                </label>

                <label className="block">
                  <span className="mb-2 block text-sm font-medium text-zinc-300">
                    Reorder Window
                  </span>
                  <input
                    min="1"
                    type="number"
                    value={settings.reorderWindow}
                    onChange={(event) =>
                      updateField("reorderWindow", event.target.value)
                    }
                    className="w-full rounded-md border border-zinc-700 bg-zinc-950 px-3 py-2 text-sm text-zinc-100 outline-none placeholder:text-zinc-500 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/20"
                  />
                </label>
              </div>

              <div className="mt-5">
                <label className="flex items-center justify-between gap-4 rounded-md border border-zinc-800 bg-zinc-950 p-3">
                  <span>
                    <span className="block text-sm font-medium text-zinc-200">
                      Require SKU on new products
                    </span>
                    <span className="mt-1 block text-xs text-zinc-500">
                      New inventory records must include a unique SKU.
                    </span>
                  </span>
                  <input
                    type="checkbox"
                    checked={settings.requireSku}
                    onChange={(event) =>
                      updateField("requireSku", event.target.checked)
                    }
                    className="h-4 w-4 accent-emerald-400"
                  />
                </label>
              </div> */}

          </form>

        </section>
      </section>
    </section>
  );
}
