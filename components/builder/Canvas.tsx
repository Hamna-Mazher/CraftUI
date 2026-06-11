/* eslint-disable @typescript-eslint/no-explicit-any */
import { componentMap } from "./data";
import { CanvasItem } from "./types";
interface Props {
  items: CanvasItem[];
  selectedId: string | null;
  onSelect: (id: string) => void;
}
export default function Canvas({
  items,
  selectedId,
  onSelect,
}: Props) {
  if (items.length === 0) {
    return (
      <div className="flex min-h-[700px] flex-col items-center justify-center rounded-3xl border-2 border-dashed border-zinc-700 bg-zinc-900/20">

  <div className="mb-6 rounded-full bg-blue-500/10 p-6">

    <span className="text-4xl">
      ✨
    </span>

  </div>

  <h2 className="text-3xl font-bold">

    Start Building

  </h2>

  <p className="mt-4 max-w-md text-center text-zinc-500">

    Select a component from the left sidebar and build your page visually.

  </p>

</div>
    );
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-500">

     {items.map((item) => {
  const Preview = componentMap[item.type];

  return (
    <div
      key={item.id}
      onClick={() => onSelect(item.id)}
      style={{
        padding: `${item.padding}px`,
        borderRadius: `${item.radius}px`,
      }}
      className={`cursor-pointer transition-all duration-300 hover:scale-[1.01] ${
  selectedId === item.id
    ? "ring-2 ring-blue-500 shadow-[0_0_30px_rgba(59,130,246,0.35)]"
    : ""
}`}
    >
          <Preview
            title={(item as any).title}
            description={(item as any).description}
            buttonText={(item as any).buttonText}
          />
    </div>
  );
})}

    </div>
  );
}