"use client";

import { FormEvent, useMemo, useState } from "react";

type InventoryStatus = "In Stock" | "Low Stock" | "Out of Stock";

type InventoryForm = {
  name: string;
  sku: string;
  category: string;
  quantity: string;
  reorderLevel: string;
  supplier: string;
  price: string;
  location: string;
  notes: string;
};

type AddedProduct = Omit<InventoryForm, "quantity" | "reorderLevel" | "price"> & {
  quantity: number;
  reorderLevel: number;
  price: number;
  status: InventoryStatus;
};

const initialForm: InventoryForm = {
  name: "",
  sku: "",
  category: "Electronics",
  quantity: "",
  reorderLevel: "",
  supplier: "",
  price: "",
  location: "",
  notes: "",
};

const categories = [
  "Electronics",
  "Accessories",
  "Furniture",
  "Supplies",
  "Office Equipment",
];



export default function AddProductPage() {
  const [form, setForm] = useState<InventoryForm>(initialForm);



  function updateField(field: keyof InventoryForm, value: string) {
    setForm((currentForm) => ({
      ...currentForm,
      [field]: value,
    }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();


    setForm(initialForm);
  }

  function handleReset() {
    setForm(initialForm);
  }

  return (
    <section className="px-6 py-8 lg:px-10">
      <section className="mx-auto max-w-6xl">
        <header className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight text-white">
            Add Product
          </h1>
          <p className="mt-1 text-sm text-zinc-400">
            Create a new inventory item with stock, supplier, and storage
            details.
          </p>
        </header>

        <section className="gap-6 xl:grid-cols-[1fr_340px]">
          <form
            onSubmit={handleSubmit}
            className="max-w rounded-lg border border-zinc-800 bg-zinc-900 p-5 shadow-sm shadow-black/20"
          >
            <div className="grid gap-5 md:grid-cols-2">
              <label className="block md:col-span-2">
                <span className="mb-2 block text-sm font-medium text-zinc-300">
                  Product Name
                </span>
                <input
                  required
                  type="text"
                  value={form.name}
                  onChange={(event) => updateField("name", event.target.value)}
                  placeholder="Wireless Keyboard"
                  className="w-full rounded-md border border-zinc-700 bg-zinc-950 px-3 py-2 text-sm text-zinc-100 outline-none placeholder:text-zinc-500 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/20"
                />
              </label>

              <label className="block">
                <span className="mb-2 block text-sm font-medium text-zinc-300">
                  SKU
                </span>
                <input
                  required
                  type="text"
                  value={form.sku}
                  onChange={(event) => updateField("sku", event.target.value)}
                  placeholder="WK-1024"
                  className="w-full rounded-md border border-zinc-700 bg-zinc-950 px-3 py-2 text-sm uppercase text-zinc-100 outline-none placeholder:text-zinc-500 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/20"
                />
              </label>

              <label className="block">
                <span className="mb-2 block text-sm font-medium text-zinc-300">
                  Category
                </span>
                <select
                  value={form.category}
                  onChange={(event) =>
                    updateField("category", event.target.value)
                  }
                  className="w-full rounded-md border border-zinc-700 bg-zinc-950 px-3 py-2 text-sm text-zinc-100 outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/20"
                >
                  {categories.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block">
                <span className="mb-2 block text-sm font-medium text-zinc-300">
                  Quantity
                </span>
                <input
                  required
                  min="0"
                  type="number"
                  value={form.quantity}
                  onChange={(event) =>
                    updateField("quantity", event.target.value)
                  }
                  placeholder="45"
                  className="w-full rounded-md border border-zinc-700 bg-zinc-950 px-3 py-2 text-sm text-zinc-100 outline-none placeholder:text-zinc-500 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/20"
                />
              </label>

              <label className="block">
                <span className="mb-2 block text-sm font-medium text-zinc-300">
                  Low Stock
                </span>
                <input
                  required
                  min="0"
                  type="number"
                  value={form.reorderLevel}
                  onChange={(event) =>
                    updateField("reorderLevel", event.target.value)
                  }
                  placeholder="10"
                  className="w-full rounded-md border border-zinc-700 bg-zinc-950 px-3 py-2 text-sm text-zinc-100 outline-none placeholder:text-zinc-500 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/20"
                />
              </label>

              <label className="block">
                <span className="mb-2 block text-sm font-medium text-zinc-300">
                  Unit Price
                </span>
                <input
                  required
                  min="0"
                  step="0.01"
                  type="number"
                  value={form.price}
                  onChange={(event) => updateField("price", event.target.value)}
                  placeholder="29.99"
                  className="w-full rounded-md border border-zinc-700 bg-zinc-950 px-3 py-2 text-sm text-zinc-100 outline-none placeholder:text-zinc-500 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/20"
                />
              </label>

              <label className="block">
                <span className="mb-2 block text-sm font-medium text-zinc-300">
                  Supplier
                </span>
                <input
                  required
                  type="text"
                  value={form.supplier}
                  onChange={(event) =>
                    updateField("supplier", event.target.value)
                  }
                  placeholder="Northwind Supply"
                  className="w-full rounded-md border border-zinc-700 bg-zinc-950 px-3 py-2 text-sm text-zinc-100 outline-none placeholder:text-zinc-500 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/20"
                />
              </label>

              <label className="block md:col-span-2">
                <span className="mb-2 block text-sm font-medium text-zinc-300">
                  Storage Location
                </span>
                <input
                  type="text"
                  value={form.location}
                  onChange={(event) =>
                    updateField("location", event.target.value)
                  }
                  placeholder="Warehouse A, Shelf 4"
                  className="w-full rounded-md border border-zinc-700 bg-zinc-950 px-3 py-2 text-sm text-zinc-100 outline-none placeholder:text-zinc-500 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/20"
                />
              </label>

              <label className="block md:col-span-2">
                <span className="mb-2 block text-sm font-medium text-zinc-300">
                  Notes
                </span>
                <textarea
                  rows={4}
                  value={form.notes}
                  onChange={(event) => updateField("notes", event.target.value)}
                  placeholder="Add packaging, warranty, or receiving notes"
                  className="w-full resize-none rounded-md border border-zinc-700 bg-zinc-950 px-3 py-2 text-sm text-zinc-100 outline-none placeholder:text-zinc-500 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/20"
                />
              </label>
            </div>

            <div className="mt-6 flex flex-col gap-3 border-t border-zinc-800 pt-5 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={handleReset}
                className="rounded-md border border-zinc-700 px-4 py-2 text-sm font-semibold text-zinc-200 hover:bg-zinc-800"
              >
                Clear
              </button>
              <button
                type="submit"
                className="rounded-md bg-emerald-400 px-4 py-2 text-sm font-semibold text-zinc-950 shadow-sm shadow-emerald-950/40 hover:bg-emerald-300"
              >
                Add Inventory
              </button>
            </div>
          </form>

        </section>
      </section>
    </section>
  );
}
