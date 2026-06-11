interface Props {
  title?: string;
  description?: string;
  buttonText?: string;
}

export default function HeroPreview({
  title = "Build beautiful websites",
  description = "Create responsive websites visually with reusable components.",
  buttonText = "Get Started",
}: Props) {
  return (
    <section className="rounded-3xl border border-zinc-800 bg-zinc-900 p-10">

      <span className="rounded-full bg-blue-500/10 px-4 py-2 text-sm text-blue-400">
        Hero
      </span>

      <h2 className="mt-6 text-4xl font-bold leading-tight text-white">
        {title}
      </h2>

      <p className="mt-5 max-w-xl text-lg text-zinc-400">
        {description}
      </p>

      <button className="mt-8 rounded-xl bg-blue-600 px-6 py-3 font-semibold transition hover:bg-blue-700">
        {buttonText}
      </button>

    </section>
  );
}