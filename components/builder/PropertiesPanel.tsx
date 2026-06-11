import { CanvasItem } from "./types";
interface Props {
  selectedItem: CanvasItem | undefined;
  onPaddingChange: (value: number) => void;
  onRadiusChange: (value: number) => void;
onTitleChange: (value: string) => void;
onDescriptionChange: (value: string) => void;
onButtonTextChange: (value: string) => void;
  onDelete: () => void;
  onDuplicate: () => void;
  onMoveUp: () => void;
  onMoveDown: () => void;
}

export default function PropertiesPanel({
  selectedItem,
  onPaddingChange,
  onRadiusChange,
  onDelete,
  onDuplicate,
  onMoveUp,
  onMoveDown,
  onTitleChange,
  onDescriptionChange,
  onButtonTextChange,
}: Props) {
  return (
    <aside className="border-l border-zinc-800 bg-[#0d0d0f] p-6">

      <h2 className="mb-6 text-lg font-semibold">
        Properties
      </h2>
    <div className="mb-6 rounded-2xl border border-zinc-800 bg-zinc-900 p-4">

  <p className="text-sm text-zinc-400">
    Selected Component
  </p>

  <h3 className="mt-2 text-xl font-semibold capitalize">
    {selectedItem?.type || "Nothing Selected"}
  </h3>

</div>
      {!selectedItem && (
        <p className="text-zinc-500">
          Select a component
        </p>
      )}

      {selectedItem && (
        <div className="space-y-6">

          <div>

            <label className="mb-2 block text-sm">
              Padding ({selectedItem.padding}px)
            </label>

            <input
              type="range"
              min={0}
              max={80}
              value={selectedItem.padding}
              onChange={(e) =>
                onPaddingChange(Number(e.target.value))
              }
              className="w-full"
            />

          </div>

          <div>

            <label className="mb-2 block text-sm">
              Radius ({selectedItem.radius}px)
            </label>

            <input
              type="range"
              min={0}
              max={40}
              value={selectedItem.radius}
              onChange={(e) =>
                onRadiusChange(Number(e.target.value))
              }
              className="w-full"
            />

          </div>
        <div className="space-y-4">

  <div>
    <label className="mb-2 block text-sm text-zinc-300">
      Title
    </label>

    <input
      type="text"
      value={selectedItem.title}
      onChange={(e) => onTitleChange(e.target.value)}
      className="w-full rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-3 outline-none focus:border-blue-500"
    />
  </div>

  <div>
    <label className="mb-2 block text-sm text-zinc-300">
      Description
    </label>

    <textarea
      rows={4}
      value={selectedItem.description}
      onChange={(e) => onDescriptionChange(e.target.value)}
      className="w-full rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-3 outline-none focus:border-blue-500"
    />
  </div>

  <div>
    <label className="mb-2 block text-sm text-zinc-300">
      Button Text
    </label>

    <input
      type="text"
      value={selectedItem.buttonText}
      onChange={(e) => onButtonTextChange(e.target.value)}
      className="w-full rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-3 outline-none focus:border-blue-500"
    />
  </div>

</div>
          <button
            onClick={onMoveUp}
            className="w-full rounded-xl bg-zinc-800 py-3"
          >
            Move Up
          </button>

          <button
            onClick={onMoveDown}
            className="w-full rounded-xl bg-zinc-800 py-3"
          >
            Move Down
          </button>

          <button
            onClick={onDuplicate}
            className="w-full rounded-xl bg-blue-600 py-3"
          >
            Duplicate
          </button>

          <button
            onClick={onDelete}
            className="w-full rounded-xl bg-red-600 py-3"
          >
            Delete
          </button>

        </div>
      )}

    </aside>
  );
}
