import Link from "next/link";
import { Boxes, LogIn } from "lucide-react";

export default function LoginWelcomePage() {
  return (
    <section className="flex min-h-screen items-center justify-center px-6 py-10">
      <div className="w-full max-w-lg rounded-lg border border-zinc-800 bg-zinc-900 p-8 shadow-sm shadow-black/20">
        <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-md bg-emerald-400/10 text-emerald-300 ring-1 ring-emerald-400/20">
          <Boxes size={26} aria-hidden="true" />
        </div>

        <h1 className="text-3xl font-bold tracking-tight text-white">
          Welcome to StockTrack
        </h1>

        <p className="mt-3 text-sm leading-6 text-zinc-400">
          Sign in to manage products, check stock levels, and keep your
          inventory moving smoothly.
        </p>

        <div className="mt-8">
          <Link
            href="/login"
            className="inline-flex items-center gap-2 rounded-md bg-emerald-400 px-4 py-2 text-sm font-semibold text-zinc-950 shadow-sm shadow-emerald-950/40 hover:bg-emerald-300"
          >
            <LogIn size={18} aria-hidden="true" />
            Log in
          </Link>
        </div>
      </div>
    </section>
  );
}
