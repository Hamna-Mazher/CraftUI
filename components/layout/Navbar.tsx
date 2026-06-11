"use client";

import Link from "next/link";
import { Menu } from "lucide-react";
import { useState } from "react";

import Container from "@/components/ui/container";
import Button from "@/components/ui/button";
import MobileMenu from "./MobileMenu";

const navLinks = [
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

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-zinc-800/60 bg-[#09090B]/80 backdrop-blur-xl">

        <Container>

          <div className="flex h-20 items-center justify-between">

            {/* Logo */}

            <Link
              href="/"
              className="text-3xl font-bold tracking-tight transition hover:opacity-90"
            >
              Craft
              <span className="text-blue-500">
                UI
              </span>
            </Link>

            {/* Desktop */}

            <div className="hidden items-center gap-10 lg:flex">

              {navLinks.map((item) => (
                <Link
                  key={item.title}
                  href={item.href}
                  className="text-sm font-medium text-zinc-400 transition duration-300 hover:text-white"
                >
                  {item.title}
                </Link>
              ))}

              <Link href="/builder">

                <Button size="sm">
                  Start Building
                </Button>

              </Link>

            </div>

            {/* Mobile */}

            <button
              onClick={() => setOpen(true)}
              className="rounded-xl p-2 transition hover:bg-zinc-900 lg:hidden"
            >
              <Menu size={24} />
            </button>

          </div>

        </Container>

      </header>

      <MobileMenu
        open={open}
        onClose={() => setOpen(false)}
      />
    </>
  );
}