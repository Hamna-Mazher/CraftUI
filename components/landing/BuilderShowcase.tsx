import Container from "@/components/ui/container";

const components = [
  "Hero",
  "Button",
  "Card",
  "Navbar",
];

const properties = [
  "Padding",
  "Radius",
  "Typography",
  "Colors",
];

export default function BuilderShowcase() {
  return (
    <section 
    id="builder-showcase"
    className="border-b border-zinc-900 py-24 lg:py-32">
      <Container>

        <div className="mx-auto max-w-3xl text-center">

          <span className="inline-flex rounded-full border border-blue-500/20 bg-blue-500/10 px-5 py-2 text-sm font-medium text-blue-400">
            Builder Preview
          </span>

          <h2 className="mt-8 text-4xl font-black tracking-tight text-white sm:text-5xl lg:text-6xl">
            Build visually. Export instantly.
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-zinc-400">
            Drag components, customize layouts and export clean React +
            Tailwind code in seconds.
          </p>

        </div>

        <div className="mt-20 overflow-hidden rounded-3xl border border-zinc-800 bg-[#111111] shadow-[0_25px_70px_rgba(0,0,0,0.45)]">

          {/* Browser */}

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

          <div className="grid lg:grid-cols-[220px_1fr_240px]">

            {/* Sidebar */}

            <div className="hidden border-r border-zinc-800 bg-[#0d0d0f] p-6 lg:block">

              <p className="mb-5 text-xs tracking-widest text-zinc-500">

                COMPONENTS

              </p>

              {components.map((item) => (

                <div
                  key={item}
                  className="mb-3 rounded-xl bg-zinc-900 px-4 py-3 text-sm text-zinc-300 transition hover:bg-blue-500/10 hover:text-white"
                >
                  {item}
                </div>

              ))}

            </div>

            {/* Canvas */}

            <div className="bg-[#111113] p-8">

              <div className="rounded-3xl border border-blue-500/20 bg-blue-500/5 p-8">

                <div className="h-8 w-64 rounded bg-blue-500/40" />

                <div className="mt-5 h-4 w-full rounded bg-zinc-700" />

                <div className="mt-3 h-4 w-4/5 rounded bg-zinc-700" />

                <div className="mt-8 h-12 w-40 rounded-xl bg-blue-600" />

              </div>

              <div className="mt-8 grid gap-5 sm:grid-cols-2">

                <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6">

                  <div className="h-5 w-28 rounded bg-zinc-700" />

                  <div className="mt-4 h-3 rounded bg-zinc-800" />

                  <div className="mt-2 h-3 w-3/4 rounded bg-zinc-800" />

                </div>

                <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6">

                  <div className="h-5 w-28 rounded bg-zinc-700" />

                  <div className="mt-4 h-3 rounded bg-zinc-800" />

                  <div className="mt-2 h-3 w-3/4 rounded bg-zinc-800" />

                </div>

              </div>

            </div>

            {/* Inspector */}

            <div className="hidden border-l border-zinc-800 bg-[#0d0d0f] p-6 lg:block">

              <p className="mb-5 text-xs tracking-widest text-zinc-500">

                PROPERTIES

              </p>

              {properties.map((item) => (

                <div
                  key={item}
                  className="mb-3 rounded-xl bg-zinc-900 px-4 py-3 text-sm text-zinc-300 transition hover:bg-zinc-800"
                >
                  {item}
                </div>

              ))}

            </div>

          </div>

        </div>

      </Container>
    </section>
  );
}