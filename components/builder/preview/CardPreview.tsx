interface Props {
  title: string;
  description: string;
}

export default function CardPreview({
  title,
  description,
}: Props) {
  return (
    <div className="rounded-3xl border border-zinc-800 bg-zinc-900 p-8">

      <div className="h-14 w-14 rounded-2xl bg-blue-500/10"></div>

      <h3 className="mt-6 text-2xl font-semibold text-white">
        {title}
      </h3>

      <p className="mt-4 leading-7 text-zinc-400">
        {description}
      </p>

    </div>
  );
}