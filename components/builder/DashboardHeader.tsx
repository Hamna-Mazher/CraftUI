"use client";

import Link from "next/link";

export default function DashboardHeader() {
  return (
    <header className="border-b border-zinc-800 bg-[#09090B]/80 backdrop-blur-xl">

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">

        <Link
          href="/"
          className="text-2xl font-bold"
        >
          Craft
          <span className="text-blue-500">
            UI
          </span>
        </Link>

        <div className="flex items-center gap-3">

          <button className="rounded-xl border border-zinc-700 px-4 py-2">

            Templates

          </button>

          <button className="rounded-xl bg-blue-600 px-4 py-2">

            New Project

          </button>

        </div>

      </div>

    </header>
  );
}