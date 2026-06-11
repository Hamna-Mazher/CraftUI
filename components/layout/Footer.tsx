import Link from "next/link";
import Container from "@/components/ui/container";

const links = [
  {
    title: "Features",
    href: "#features",
  },
  {
    title: "Builder",
    href: "/builder",
  },
  {
    title: "How It Works",
    href: "#how-it-works",
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-zinc-800 bg-[#09090B]">

      <Container>

        <div className="py-16">

          <div className="flex flex-col items-center justify-between gap-10 lg:flex-row">

            {/* Logo */}

            <div className="text-center lg:text-left">

              <Link
                href="/"
                className="text-3xl font-black tracking-tight text-white"
              >
                Craft
                <span className="text-blue-500">
                  UI
                </span>
              </Link>

              <p className="mt-5 max-w-md leading-7 text-zinc-500">
                A modern visual React builder that helps developers
                create beautiful interfaces and export clean
                production-ready React + Tailwind code.
              </p>

            </div>

            {/* Navigation */}

            <div className="flex flex-wrap justify-center gap-8">

              {links.map((link) => (
                <Link
                  key={link.title}
                  href={link.href}
                  className="text-zinc-400 transition duration-300 hover:text-blue-400"
                >
                  {link.title}
                </Link>
              ))}

            </div>

          </div>

          {/* Divider */}

          <div className="my-10 h-px bg-zinc-800" />

          {/* Bottom */}

          <div className="flex flex-col items-center justify-between gap-4 text-sm text-zinc-500 lg:flex-row">

            <p>
              © 2026 CraftUI. All rights reserved.
            </p>

            <p>
              Built with Next.js • React • Tailwind CSS
            </p>

          </div>

        </div>

      </Container>

    </footer>
  );
}