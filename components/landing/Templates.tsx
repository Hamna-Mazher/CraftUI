import Container from "@/components/ui/container";
import {
  LayoutPanelTop,
  SlidersHorizontal,
  Code2,
  ArrowRight,
} from "lucide-react";

const steps = [
  {
    title: "Choose Components",
    description:
      "Select ready-made UI blocks and build your page visually with a single click.",
    icon: LayoutPanelTop,
  },
  {
    title: "Customize Everything",
    description:
      "Adjust padding, radius, typography and colors in real time with live preview.",
    icon: SlidersHorizontal,
  },
  {
    title: "Export React Code",
    description:
      "Copy clean React + Tailwind code instantly and use it in your own projects.",
    icon: Code2,
  },
];

export default function Templates() {
  return (
  <section
  id="how-it-works"
  className="border-b border-zinc-900 py-24 lg:py-32"
>
      <Container>
        <div className="mx-auto max-w-3xl text-center">

          <span className="inline-flex rounded-full border border-blue-500/20 bg-blue-500/10 px-5 py-2 text-sm font-medium text-blue-400">
            How It Works
          </span>

          <h2 className="mt-8 text-4xl font-black tracking-tight text-white sm:text-5xl lg:text-6xl">
            Three simple steps
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-zinc-400">
            Build beautiful interfaces visually without wasting time writing
            repetitive code.
          </p>

        </div>

        <div className="mt-20 grid gap-8 lg:grid-cols-3">

          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <div
                key={step.title}
                className="relative rounded-3xl border border-zinc-800 bg-zinc-900/40 p-8 transition duration-300 hover:-translate-y-2 hover:border-blue-500/40 hover:bg-zinc-900"
              >

                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-500/10">

                  <Icon
                    size={30}
                    className="text-blue-500"
                  />

                </div>

                <div className="mt-8">

                  <span className="text-sm font-semibold text-blue-400">
                    Step 0{index + 1}
                  </span>

                  <h3 className="mt-3 text-2xl font-bold text-white">
                    {step.title}
                  </h3>

                  <p className="mt-4 leading-7 text-zinc-400">
                    {step.description}
                  </p>

                </div>

                {index !== steps.length - 1 && (
                  <div className="absolute -right-4 top-1/2 hidden -translate-y-1/2 lg:block">

                    <div className="flex h-10 w-10 items-center justify-center rounded-full border border-zinc-800 bg-[#09090B]">

                      <ArrowRight
                        size={18}
                        className="text-blue-500"
                      />

                    </div>

                  </div>
                )}

              </div>
            );
          })}

        </div>

        <div className="mt-20 rounded-3xl border border-blue-500/20 bg-blue-500/5 p-8 text-center">

          <h3 className="text-2xl font-bold text-white">
            From idea to production in minutes
          </h3>

          <p className="mx-auto mt-4 max-w-2xl leading-7 text-zinc-400">
            No complex setup. No repetitive coding. Just build visually,
            customize instantly and export production-ready React + Tailwind
            components.
          </p>

        </div>

      </Container>
    </section>
  );
}