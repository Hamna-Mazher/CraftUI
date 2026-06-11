"use client";

import Link from "next/link";
import Container from "@/components/ui/container";

const stats = [
  {
    value: "50+",
    label: "Components",
  },
  {
    value: "500+",
    label: "Developers",
  },
  {
    value: "100%",
    label: "Responsive",
  },
];

const sidebarItems = [
  "Hero",
  "Navbar",
  "Card",
  "Button",
];

const inspectorItems = [
  "Padding",
  "Radius",
  "Typography",
  "Colors",
];

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden border-b border-zinc-900 bg-[#09090B] py-24 lg:py-32"
    >
      {/* Background */}

      <div className="absolute inset-0 -z-10 overflow-hidden">

        <div
          className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.08) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.08) 1px,transparent 1px)",
            backgroundSize: "80px 80px",
          }}
        />

        <div className="absolute left-1/2 top-24 h-[650px] w-[650px] -translate-x-1/2 rounded-full bg-blue-600/20 blur-[180px]" />

        <div className="absolute -left-20 top-40 h-80 w-80 rounded-full bg-cyan-500/10 blur-[140px]" />

        <div className="absolute -right-24 bottom-20 h-96 w-96 rounded-full bg-purple-500/10 blur-[160px]" />

      </div>

      <Container>

        <div className="mx-auto max-w-5xl text-center">

          <span className="inline-flex items-center rounded-full border border-blue-500/20 bg-blue-500/10 px-5 py-2 text-sm font-semibold text-blue-400 backdrop-blur">

            ✨ Build React UI Visually

          </span>

          <h1 className="mt-10 text-5xl font-black leading-none tracking-tight text-white sm:text-6xl lg:text-8xl">

            Build Modern

           <span className="block gradient-text">

Interfaces

</span>

            Without Writing Layout Code

          </h1>

          <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-zinc-400 sm:text-xl">

            Drag components, customize every section and export
            production-ready React + Tailwind code instantly.
            Fast, responsive and developer friendly.

          </p>

          <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">

            <Link
              href="/builder"
              className="rounded-2xl bg-blue-600 px-8 py-4 font-semibold shadow-xl shadow-blue-600/30 transition-all duration-300 hover:-translate-y-1 hover:bg-blue-700"
            >
              Start Building
            </Link>

            <a
              href="#builder-preview"
              className="float-animation rounded-2xl border border-zinc-700 bg-zinc-900/60 px-8 py-4 font-semibold backdrop-blur transition-all duration-300 hover:border-blue-500 hover:bg-zinc-800"
            >
              Live Preview
            </a>

          </div>

          <div className="mx-auto mt-20 grid max-w-3xl grid-cols-3 gap-6">

            {stats.map((item) => (

             <div
key={item.label}
className="glass-card rounded-2xl py-6 transition duration-300 hover:-translate-y-1 hover:border-blue-500/40"
>

                <h3 className="text-4xl font-black text-white">

                  {item.value}

                </h3>

                <p className="mt-3 text-sm uppercase tracking-wider text-zinc-500">

                  {item.label}

                </p>

              </div>

            ))}

          </div>

        </div>

        <div
          id="builder-preview"
          className="mx-auto mt-24 max-w-6xl overflow-hidden rounded-[32px] border border-zinc-800 bg-[#111111] shadow-[0_30px_120px_rgba(37,99,235,.18)] transition-all duration-500 hover:-translate-y-2 hover:border-blue-500/40"
        >

          {/* Browser Header */}

          <div className="flex items-center justify-between border-b border-zinc-800 px-6 py-4">

            <div className="flex gap-2">

              <div className="h-3 w-3 rounded-full bg-red-500" />

              <div className="h-3 w-3 rounded-full bg-yellow-500" />

              <div className="h-3 w-3 rounded-full bg-green-500" />

            </div>

            <span className="text-sm text-zinc-500">

              CraftUI Builder

            </span>

          </div>
                    {/* Desktop Builder */}

          <div className="hidden lg:grid lg:min-h-[500px] lg:grid-cols-[240px_1fr_240px]">

            {/* Left Sidebar */}

            <div className="border-r border-zinc-800 bg-[#0d0d0f] p-6">

              <p className="mb-6 text-xs font-semibold tracking-[0.25em] text-zinc-500">

                COMPONENTS

              </p>

              {sidebarItems.map((item, index) => (

                <div
                  key={item}
                  className={`mb-4 rounded-2xl px-4 py-3 text-sm transition-all duration-300 ${
                    index === 0
                      ? "border border-blue-500/30 bg-blue-500/10 text-blue-400"
                      : "bg-zinc-900 text-zinc-300 hover:bg-zinc-800"
                  }`}
                >
                  {item}
                </div>

              ))}

            </div>

            {/* Canvas */}

            <div className="bg-[#111113] p-8">

              <div className="rounded-3xl border border-zinc-800 bg-zinc-900/40 p-8">

                <div className="h-10 w-64 rounded-xl bg-blue-500/40" />

                <div className="mt-6 h-4 w-full rounded-full bg-zinc-700" />

                <div className="mt-3 h-4 w-4/5 rounded-full bg-zinc-700" />

                <div className="mt-10 h-12 w-44 rounded-xl bg-blue-600 shadow-lg shadow-blue-600/30" />

              </div>

              <div className="mt-8 grid grid-cols-2 gap-5">

                <div className="rounded-3xl border border-zinc-800 bg-zinc-900 p-6 transition hover:-translate-y-1 hover:border-blue-500/30">

                  <div className="h-5 w-28 rounded bg-zinc-700" />

                  <div className="mt-5 h-3 rounded bg-zinc-800" />

                  <div className="mt-3 h-3 w-3/4 rounded bg-zinc-800" />

                </div>

                <div className="rounded-3xl border border-zinc-800 bg-zinc-900 p-6 transition hover:-translate-y-1 hover:border-blue-500/30">

                  <div className="h-5 w-24 rounded bg-zinc-700" />

                  <div className="mt-5 h-3 rounded bg-zinc-800" />

                  <div className="mt-3 h-3 w-2/3 rounded bg-zinc-800" />

                </div>

              </div>

            </div>

            {/* Right Inspector */}

            <div className="border-l border-zinc-800 bg-[#0d0d0f] p-6">

              <p className="mb-6 text-xs font-semibold tracking-[0.25em] text-zinc-500">

                PROPERTIES

              </p>

              {inspectorItems.map((item) => (

                <div
                  key={item}
                  className="mb-4 rounded-2xl bg-zinc-900 px-4 py-3 text-sm text-zinc-300 transition hover:bg-zinc-800"
                >
                  {item}
                </div>

              ))}

            </div>

          </div>

          {/* Mobile Preview */}

          <div className="p-6 lg:hidden">

            <div className="rounded-3xl border border-zinc-800 bg-zinc-900 p-8 shadow-xl">

              <div className="h-8 w-40 rounded-lg bg-blue-500/40" />

              <div className="mt-6 h-4 rounded-full bg-zinc-700" />

              <div className="mt-3 h-4 w-4/5 rounded-full bg-zinc-700" />

              <div className="mt-8 h-11 w-36 rounded-xl bg-blue-600" />

              <div className="mt-8 grid grid-cols-2 gap-4">

                <div className="h-20 rounded-2xl bg-zinc-800" />

                <div className="h-20 rounded-2xl bg-zinc-800" />

              </div>

            </div>

          </div>

        </div>

      </Container>

    </section>
  );
}