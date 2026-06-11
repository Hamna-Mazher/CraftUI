"use client";

export default function DashboardHero() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-12">

      <h1 className="text-4xl font-bold">

        Welcome back 👋

      </h1>

      <p className="mt-3 text-zinc-400">

        Continue building beautiful interfaces.

      </p>

      <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">

        <div className="rounded-3xl border border-zinc-800 bg-zinc-900 p-8">

          <p className="text-zinc-400">

            Total Projects

          </p>

          <h2 className="mt-5 text-5xl font-bold">

            08

          </h2>

        </div>

        <div className="rounded-3xl border border-zinc-800 bg-zinc-900 p-8">

          <p className="text-zinc-400">

            Templates

          </p>

          <h2 className="mt-5 text-5xl font-bold">

            24

          </h2>

        </div>

        <div className="rounded-3xl border border-zinc-800 bg-zinc-900 p-8">

          <p className="text-zinc-400">

            Components

          </p>

          <h2 className="mt-5 text-5xl font-bold">

            150+

          </h2>

        </div>

      </div>

      <div className="mt-10 rounded-3xl border border-zinc-800 bg-gradient-to-br from-zinc-900 to-[#111111] p-8">

        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">

          <div>

            <h2 className="text-3xl font-bold">

              Create a new project

            </h2>

            <p className="mt-3 text-zinc-400">

              Start building your next amazing interface.

            </p>

          </div>

          <button className="rounded-2xl bg-blue-600 px-8 py-4 font-semibold transition hover:bg-blue-700">

            Create Project

          </button>

        </div>

      </div>

    </section>
  );
}