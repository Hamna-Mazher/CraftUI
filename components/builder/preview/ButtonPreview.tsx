interface Props {
  buttonText: string;
}

export default function ButtonPreview({
  buttonText,
}: Props) {
  return (
    <div className="rounded-3xl border border-zinc-800 bg-zinc-900 p-8">

      <button className="rounded-xl bg-blue-600 px-6 py-3 font-semibold transition hover:bg-blue-700">
        {buttonText}
      </button>

    </div>
  );
}