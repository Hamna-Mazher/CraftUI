interface Props {
  preview: boolean;
  onPreview: () => void;
  onClear: () => void;
}

export default function Toolbar({
  preview,
  onPreview,
  onClear,
}: Props) {
  return (
    <div className="mb-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-zinc-800 bg-zinc-900 p-5">

      <div>

        <h2 className="text-2xl font-bold">
          Visual Builder
        </h2>

        <p className="mt-1 text-sm text-zinc-400">
          Build responsive pages visually.
        </p>

      </div>

      <div className="flex gap-3">

        <button
          onClick={onPreview}
          className="rounded-xl bg-blue-600 px-5 py-3 transition hover:bg-blue-700"
        >
          {preview ? "Edit Mode" : "Preview"}
        </button>

        <button
          onClick={onClear}
          className="rounded-xl bg-red-600 px-5 py-3 transition hover:bg-red-700"
        >
          Clear Canvas
        </button>

      </div>

    </div>
  );
}