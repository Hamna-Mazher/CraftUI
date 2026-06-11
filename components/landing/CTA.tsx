import Link from "next/link";
import Container from "@/components/ui/container";

export default function CTA() {
  return (
    <section className="border-b border-zinc-900 py-24 lg:py-32">
      <Container>

        <div className="relative overflow-hidden rounded-4xl border border-blue-500/20 bg-gradient-to-br from-zinc-900 via-[#101018] to-zinc-900 p-8 sm:p-12 lg:p-16">

          {/* Background Glow */}

          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-blue-600/10 blur-3xl" />

          <div className="absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-purple-600/10 blur-3xl" />

          <div className="relative mx-auto max-w-3xl text-center">

            <span className="inline-flex rounded-full border border-blue-500/20 bg-blue-500/10 px-5 py-2 text-sm font-medium text-blue-400">
              Ready to Build?
            </span>

            <h2 className="mt-8 text-4xl font-black tracking-tight text-white sm:text-5xl lg:text-6xl">
              Turn your ideas into
              <span className="block text-blue-500">
                beautiful React interfaces.
              </span>
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-zinc-400">
              Create layouts visually, customize every detail and export clean
              React + Tailwind code in just a few clicks.
            </p>

            <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">

              <Link
                href="/builder"
                className="rounded-xl bg-blue-600 px-8 py-4 font-semibold transition-all duration-300 hover:-translate-y-1 hover:bg-blue-700"
              >
                Start Building
              </Link>

              <a
                href="#features"
                className="rounded-xl border border-zinc-700 px-8 py-4 font-semibold transition-all duration-300 hover:border-blue-500 hover:bg-zinc-900"
              >
                Explore Features
              </a>

            </div>

          </div>

        </div>

      </Container>
    </section>
  );
}