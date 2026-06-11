"use client";

import Link from "next/link";
import { X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface Props {
  open: boolean;
  onClose: () => void;
}

const links = [
  {
    title: "Features",
    href: "#features",
  },
  {
    title: "How It Works",
    href: "#how-it-works",
  },
  {
    title: "Builder",
    href: "/builder",
  },
];

export default function MobileMenu({
  open,
  onClose,
}: Props) {
  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Overlay */}

          <motion.div
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm"
          />

          {/* Drawer */}

          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{
              duration: 0.3,
            }}
            className="fixed right-0 top-0 z-50 flex h-screen w-[300px] flex-col border-l border-zinc-800 bg-[#09090B]"
          >
            {/* Header */}

            <div className="flex items-center justify-between border-b border-zinc-800 p-6">

              <Link
                href="/"
                onClick={onClose}
                className="text-2xl font-black"
              >
                Craft
                <span className="text-blue-500">
                  UI
                </span>
              </Link>

              <button
                onClick={onClose}
                className="rounded-xl p-2 transition hover:bg-zinc-800"
              >
                <X size={22} />
              </button>

            </div>

            {/* Links */}

            <nav className="flex flex-1 flex-col gap-3 p-6">

              {links.map((item) => (
                <Link
                  key={item.title}
                  href={item.href}
                  onClick={onClose}
                  className="rounded-xl px-5 py-4 text-lg font-medium text-zinc-300 transition hover:bg-zinc-900 hover:text-white"
                >
                  {item.title}
                </Link>
              ))}

            </nav>

            {/* Bottom CTA */}

            <div className="border-t border-zinc-800 p-6">

              <Link
                href="/builder"
                onClick={onClose}
                className="block w-full rounded-xl bg-blue-600 px-6 py-4 text-center font-semibold transition hover:bg-blue-700"
              >
                Start Building
              </Link>

            </div>

          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}