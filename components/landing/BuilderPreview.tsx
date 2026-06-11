"use client";

import { motion } from "framer-motion";
import Container from "@/components/ui/container";

export default function BuilderPreview() {
  return (
    <section className="py-24">

      <Container>

        <div className="text-center">

          <span className="rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-2 text-sm text-blue-400">

            Live Builder

          </span>

          <h2 className="mt-6 text-4xl font-bold sm:text-5xl">

            Design visually.

            <span className="block text-blue-500">

              Export instantly.

            </span>

          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-zinc-400">

            Drag, drop and customize components with a modern visual
            editor built for React developers.

          </p>

        </div>

        <motion.div

          initial={{
            opacity: 0,
            y: 40,
          }}

          whileInView={{
            opacity: 1,
            y: 0,
          }}

          viewport={{
            once: true,
          }}

          transition={{
            duration: 0.7,
          }}

          className="mt-16 overflow-hidden rounded-3xl border border-zinc-800 bg-gradient-to-b from-zinc-900 to-[#111111] shadow-2xl"

        >

          <div className="flex items-center gap-2 border-b border-zinc-800 p-5">

            <div className="h-3 w-3 rounded-full bg-red-500" />

            <div className="h-3 w-3 rounded-full bg-yellow-500" />

            <div className="h-3 w-3 rounded-full bg-green-500" />

          </div>

          <div className="grid min-h-[520px] grid-cols-1 lg:grid-cols-[260px_1fr_320px]">

            {/* Sidebar */}

            <div className="border-b border-zinc-800 p-6 lg:border-b-0 lg:border-r">

              <h3 className="font-semibold">

                Components

              </h3>

              <div className="mt-6 space-y-3">

                {[
                  "Button",
                  "Card",
                  "Input",
                  "Navbar",
                  "Hero",
                  "Pricing",
                ].map((item) => (

                  <div
                    key={item}
                    className="rounded-xl border border-zinc-800 bg-zinc-900 p-4 transition hover:border-blue-500/30"
                  >
                    {item}
                  </div>

                ))}

              </div>

            </div>

            {/* Canvas */}

            <div className="border-b border-zinc-800 p-8 lg:border-b-0 lg:border-r">

              <div className="rounded-2xl border border-dashed border-blue-500/30 bg-[#0f172a]/20 p-6">

                <div className="h-12 rounded-xl bg-zinc-800" />

                <div className="mt-5 h-36 rounded-2xl bg-blue-500/20" />

                <div className="mt-5 grid grid-cols-2 gap-4">

                  <div className="h-24 rounded-xl bg-zinc-800" />

                  <div className="h-24 rounded-xl bg-zinc-800" />

                </div>

              </div>

            </div>

            {/* Properties */}

            <div className="p-6">

              <h3 className="font-semibold">

                Properties

              </h3>

              <div className="mt-6 space-y-5">

                <div>

                  <p className="mb-2 text-sm text-zinc-400">

                    Border Radius

                  </p>

                  <div className="h-3 rounded-full bg-zinc-800">

                    <div className="h-full w-3/4 rounded-full bg-blue-500" />

                  </div>

                </div>

                <div>

                  <p className="mb-2 text-sm text-zinc-400">

                    Padding

                  </p>

                  <div className="h-3 rounded-full bg-zinc-800">

                    <div className="h-full w-1/2 rounded-full bg-blue-500" />

                  </div>

                </div>

                <div>

                  <p className="mb-2 text-sm text-zinc-400">

                    Shadow

                  </p>

                  <div className="h-3 rounded-full bg-zinc-800">

                    <div className="h-full w-2/3 rounded-full bg-blue-500" />

                  </div>

                </div>

              </div>

            </div>

          </div>

        </motion.div>

      </Container>

    </section>
  );
}