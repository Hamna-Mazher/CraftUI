interface SidebarProps {
  components: {
    id: string;
    name: string;
  }[];

  onAdd: (type: string) => void;
}

export default function Sidebar({
  components,
  onAdd,
}: SidebarProps) {
  return (
    <aside className="border-r border-zinc-800 bg-[#0d0d0f] p-6">

      <p className="mb-6 text-xs tracking-widest text-zinc-500">
        COMPONENTS
      </p>

      <div className="space-y-3">

        {components.map((component) => (
          <button
            key={component.id}
            onClick={() => onAdd(component.id)}
            className="w-full rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-3 text-left transition hover:border-blue-500 hover:bg-blue-500/10"
          >
            {component.name}
          </button>
        ))}

      </div>

    </aside>
  );
}