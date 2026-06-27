import Link from "next/link";

type StatCard = {
  label: string;
  value: string;
  change: string;
};

type InventoryItem = {
  name: string;
  sku: string;
  category: string;
  quantity: number;
  status: "In Stock" | "Low Stock" | "Out of Stock";
};

const stats: StatCard[] = [
  { label: "Total Products", value: "1,248", change: "+12 this week" },
  { label: "Low Stock", value: "32", change: "Needs attention" },
  { label: "Open Orders", value: "18", change: "6 arriving soon" },
  { label: "Inventory Value", value: "$84,920", change: "+4.8% this month" },
];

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
];

export default function DashboardPage() {
  return (
    <section className="p-6 lg:p-8">
      <section className="mx-auto max-w-6xl">
      <header className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">
            Inventory Dashboard
          </h2>
          <p className="mt-1 text-sm text-zinc-400">
            Track stock levels, orders, and inventory alerts.
          </p>
        </div>
      </header>

      <section className="mb-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-lg border border-zinc-800 bg-zinc-900 p-5 shadow-sm shadow-black/20"
          >
            <p className="text-sm font-medium text-zinc-400">{stat.label}</p>
            <p className="mt-2 text-3xl font-bold text-white">{stat.value}</p>
            <p className="mt-1 text-sm text-zinc-500">{stat.change}</p>
          </div>
        ))}
      </section>

      <section className="grid gap-6 xl:grid-cols-[1fr_320px]">
        <div className="rounded-lg border border-zinc-800 bg-zinc-900 shadow-sm shadow-black/20">
          <div className="border-b border-zinc-800 p-5">
            <h3 className="font-semibold text-white">Recent Inventory</h3>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-zinc-950/60 text-zinc-400">
                <tr>
                  <th className="px-5 py-3 font-medium">Item</th>
                  <th className="px-5 py-3 font-medium">SKU</th>
                  <th className="px-5 py-3 font-medium">Category</th>
                  <th className="px-5 py-3 font-medium">Qty</th>
                  <th className="px-5 py-3 font-medium">Status</th>
                </tr>
              </thead>

              <tbody>
                {inventoryItems.map((item) => (
                  <tr
                    key={item.sku}
                    className="border-t border-zinc-800 hover:bg-zinc-800/50"
                  >
                    <td className="px-5 py-4 font-medium text-zinc-100">
                      {item.name}
                    </td>
                    <td className="px-5 py-4 text-zinc-400">{item.sku}</td>
                    <td className="px-5 py-4 text-zinc-400">
                      {item.category}
                    </td>
                    <td className="px-5 py-4 text-zinc-400">
                      {item.quantity}
                    </td>
                    <td className="px-5 py-4">
                      <span
                        className={
                          item.status === "In Stock"
                            ? "rounded-full bg-emerald-400/10 px-2 py-1 text-xs font-semibold text-emerald-300 ring-1 ring-inset ring-emerald-400/20"
                            : item.status === "Low Stock"
                              ? "rounded-full bg-amber-400/10 px-2 py-1 text-xs font-semibold text-amber-300 ring-1 ring-inset ring-amber-400/20"
                              : "rounded-full bg-rose-400/10 px-2 py-1 text-xs font-semibold text-rose-300 ring-1 ring-inset ring-rose-400/20"
                        }
                      >
                        {item.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <aside className="rounded-lg border border-zinc-800 bg-zinc-900 p-5 shadow-sm shadow-black/20">
          <h3 className="font-semibold text-white">Alerts</h3>

          <div className="mt-4 space-y-3">
            <div className="rounded-md border border-rose-400/20 bg-rose-400/10 p-3 text-sm text-rose-200">
              Printer Ink is out of stock.
            </div>
            <div className="rounded-md border border-amber-400/20 bg-amber-400/10 p-3 text-sm text-amber-200">
              USB-C Cable is below reorder level.
            </div>
            <div className="rounded-md border border-sky-400/20 bg-sky-400/10 p-3 text-sm text-sky-200">
              6 purchase orders are arriving soon.
            </div>
          </div>
        </aside>
      </section>
      </section>
    </section>
  );
}
