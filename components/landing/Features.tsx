import Container from "@/components/ui/container";
import {
  MousePointerClick,
  Eye,
  Smartphone,
  Code2,
  LayoutGrid,
  Sparkles,
} from "lucide-react";

const features = [
  {
    title: "Drag & Drop",
    description:
      "Build beautiful layouts visually without writing repetitive code.",
    icon: MousePointerClick,
  },
  {
    title: "Live Preview",
    description:
      "See every change instantly while designing your interface.",
    icon: Eye,
  },
  {
    title: "Responsive Design",
    description:
      "Every component adapts perfectly across mobile, tablet and desktop.",
    icon: Smartphone,
  },
  {
    title: "React Code Export",
    description:
      "Generate clean React + Tailwind code ready for production.",
    icon: Code2,
  },
  {
    title: "Reusable Components",
    description:
      "Create once and reuse components across multiple pages.",
    icon: LayoutGrid,
  },
  {
    title: "Fast Workflow",
    description:
      "Design modern interfaces in minutes with an intuitive builder.",
    icon: Sparkles,
  },
];

export default function Features() {
  return (
    <section
      id="features"
      className="border-b border-zinc-900 py-24 lg:py-32"
    >
      <Container>
        <div className="mx-auto max-w-3xl text-center">

          <span className="inline-flex rounded-full border border-blue-500/20 bg-blue-500/10 px-5 py-2 text-sm font-medium text-blue-400">
            Why CraftUI
          </span>

          <h2 className="mt-8 text-4xl font-black tracking-tight text-white sm:text-5xl lg:text-6xl">
            Everything you need to build faster
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-zinc-400">
            Design visually, customize effortlessly and export production-ready
            React + Tailwind code with a modern workflow.
          </p>
        </div>

        <div className="mt-20 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">

          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="group rounded-3xl border border-zinc-800 bg-zinc-900/40 p-8 transition-all duration-300 hover:-translate-y-2 hover:border-blue-500/40 hover:bg-zinc-900"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-500/10 transition group-hover:bg-blue-500/20">

                  <Icon
                    size={30}
                    className="text-blue-500"
                  />

                </div>

                <h3 className="mt-8 text-2xl font-bold text-white">
                  {feature.title}
                </h3>

                <p className="mt-4 leading-7 text-zinc-400">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}