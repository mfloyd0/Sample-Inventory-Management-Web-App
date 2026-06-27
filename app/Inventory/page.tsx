"use client";

import Link from "next/link";
import { useMemo, useState } from "react";


type InventoryStatus = "In Stock" | "Low Stock" | "Out of Stock";

type InventoryItem = {
  name: string;
  sku: string;
  category: string;
  quantity: number;
  status: InventoryStatus;
};

const inventoryItems: InventoryItem[] = [
  {
    name: "Wireless Mouse",
    sku: "WM-2048",
    category: "Electronics",
    quantity: 145,
    status: "In Stock",
  },
  {
    name: "USB-C Cable",
    sku: "UC-1001",
    category: "Accessories",
    quantity: 12,
    status: "Low Stock",
  },
  {
    name: "Office Chair",
    sku: "OC-3302",
    category: "Furniture",
    quantity: 38,
    status: "In Stock",
  },
  {
    name: "Printer Ink",
    sku: "PI-7781",
    category: "Supplies",
    quantity: 0,
    status: "Out of Stock",
  },
  {
    name: "Laptop Stand",
    sku: "LS-9084",
    category: "Accessories",
    quantity: 64,
    status: "In Stock",
  },
  {
    name: "Desk Lamp",
    sku: "DL-5510",
    category: "Furniture",
    quantity: 9,
    status: "Low Stock",
  },
];

const statusFilters = ["All", "In Stock", "Low Stock", "Out of Stock"] as const;

function getStatusClasses(status: InventoryStatus) {
  if (status === "In Stock") {
    return "bg-emerald-400/10 text-emerald-300 ring-emerald-400/20";
  }

  if (status === "Low Stock") {
    return "bg-amber-400/10 text-amber-300 ring-amber-400/20";
  }

  return "bg-rose-400/10 text-rose-300 ring-rose-400/20";
}

export default function InventoryPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] =
    useState<(typeof statusFilters)[number]>("All");

  const filteredItems = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase();

    return inventoryItems.filter((item) => {
      const matchesSearch =
        item.name.toLowerCase().includes(normalizedSearch) ||
        item.sku.toLowerCase().includes(normalizedSearch) ||
        item.category.toLowerCase().includes(normalizedSearch);

      const matchesStatus =
        statusFilter === "All" || item.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [searchTerm, statusFilter]);

  return (
    <section className="px-6 py-8 lg:px-10">
      <section className="mx-auto max-w-6xl">
        <header className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-white">
              Inventory
            </h1>
            <p className="mt-1 text-sm text-zinc-400">
              Review item quantities, categories, SKUs, and stock status.
            </p>
          </div>
        </header>

        <section className="mb-5 grid gap-3 rounded-lg border border-zinc-800 bg-zinc-900 p-4 shadow-sm shadow-black/20 md:grid-cols-[1fr_220px]">
          <label className="block">
            <span className="mb-2 block text-sm font-medium text-zinc-300">
              Search
            </span>
            <input
              type="search"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Search by name, SKU, or category"
              className="w-full rounded-md border border-zinc-700 bg-zinc-950 px-3 py-2 text-sm text-zinc-100 outline-none placeholder:text-zinc-500 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/20"
            />
          </label>

          <label className="block">
            <span className="mb-2 block text-sm font-medium text-zinc-300">
              Filter
            </span>
            <select
              value={statusFilter}
              onChange={(event) =>
                setStatusFilter(
                  event.target.value as (typeof statusFilters)[number]
                )
              }
              className="w-full rounded-md border border-zinc-700 bg-zinc-950 px-3 py-2 text-sm text-zinc-100 outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/20"
            >
              {statusFilters.map((filter) => (
                <option key={filter} value={filter}>
                  {filter}
                </option>
              ))}
            </select>
          </label>
        </section>

        <section className="overflow-hidden rounded-lg border border-zinc-800 bg-zinc-900 shadow-sm shadow-black/20">
          <div className="border-b border-zinc-800 px-5 py-4">
            <h2 className="font-semibold text-white">Inventory List</h2>
            <p className="mt-1 text-sm text-zinc-400">
              Showing {filteredItems.length} of {inventoryItems.length} items
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-zinc-950/60 text-zinc-400">
                <tr>
                  <th className="px-5 py-3 font-medium">Name</th>
                  <th className="px-5 py-3 font-medium">SKU</th>
                  <th className="px-5 py-3 font-medium">Status</th>
                  <th className="px-5 py-3 font-medium">Quantity</th>
                  <th className="px-5 py-3 font-medium">Category</th>
                </tr>
              </thead>

              <tbody>
                {filteredItems.map((item) => (
                  <tr
                    key={item.sku}
                    className="border-t border-zinc-800 hover:bg-zinc-800/50"
                  >
                    <td className="px-5 py-4 font-medium text-zinc-100">
                      {item.name}
                    </td>
                    <td className="px-5 py-4 text-zinc-400">{item.sku}</td>
                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-2 py-1 text-xs font-semibold ring-1 ring-inset ${getStatusClasses(
                          item.status
                        )}`}
                      >
                        {item.status}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-zinc-400">
                      {item.quantity}
                    </td>
                    <td className="px-5 py-4 text-zinc-400">
                      {item.category}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredItems.length === 0 ? (
            <div className="border-t border-zinc-800 px-5 py-10 text-center text-sm text-zinc-400">
              No inventory items match your search.
            </div>
          ) : null}
        </section>
      </section>
    </section>
  );
}
