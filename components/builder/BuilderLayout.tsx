/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import { useEffect, useState } from "react";

import Sidebar from "./Sidebar";
import Canvas from "./Canvas";
import PropertiesPanel from "./PropertiesPanel";
import Toolbar from "./Toolbar";

import { availableComponents } from "./data";
import { landingTemplate } from "./templates";
import { CanvasItem } from "./types";

import { exportReact } from "@/lib/export";

export default function BuilderLayout() {
  const [items, setItems] = useState<CanvasItem[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [preview, setPreview] = useState(false);

  const selectedItem = items.find(
    (item) => item.id === selectedId
  );

  function updateSelected(values: Partial<CanvasItem>) {
    if (!selectedId) return;

    setItems((prev) =>
      prev.map((item) =>
        item.id === selectedId
          ? {
              ...item,
              ...values,
            }
          : item
      )
    );
  }

  function addComponent(type: string) {
    const newItem: CanvasItem = {
      id: crypto.randomUUID(),

      type: type as CanvasItem["type"],

      padding: 32,
      radius: 24,

      title: "Build beautiful websites",
      description:
        "Create responsive websites visually.",

      buttonText: "Get Started",
    } as CanvasItem;

    setItems((prev) => [...prev, newItem]);
    setSelectedId(newItem.id);
  }

  function loadTemplate() {
    const template = landingTemplate.map((item) => ({
      ...item,
      id: crypto.randomUUID(),
    }));

    setItems(template);
    setSelectedId(null);
  }

  function clearCanvas() {
    setItems([]);
    setSelectedId(null);

    localStorage.removeItem("craftui-layout");
  }

  function deleteComponent() {
    if (!selectedId) return;

    setItems((prev) =>
      prev.filter((item) => item.id !== selectedId)
    );

    setSelectedId(null);
  }

  function duplicateComponent() {
    if (!selectedId) return;

    const current = items.find(
      (item) => item.id === selectedId
    );

    if (!current) return;

    const duplicate: CanvasItem = {
      ...current,
      id: crypto.randomUUID(),
    };

    setItems((prev) => [...prev, duplicate]);
    setSelectedId(duplicate.id);
  }

  function moveUp() {
    if (!selectedId) return;

    const index = items.findIndex(
      (item) => item.id === selectedId
    );

    if (index <= 0) return;

    const updated = [...items];

    [updated[index], updated[index - 1]] = [
      updated[index - 1],
      updated[index],
    ];

    setItems(updated);
  }

  function moveDown() {
    if (!selectedId) return;

    const index = items.findIndex(
      (item) => item.id === selectedId
    );

    if (index === -1 || index === items.length - 1)
      return;

    const updated = [...items];

    [updated[index], updated[index + 1]] = [
      updated[index + 1],
      updated[index],
    ];

    setItems(updated);
  }

  useEffect(() => {
    const saved =
      localStorage.getItem("craftui-layout");

    if (saved) {
      setItems(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(
      "craftui-layout",
      JSON.stringify(items)
    );
  }, [items]);
    return (
    <main className="min-h-screen bg-[#09090B] text-white">

      {/* Header */}

      <header className="sticky top-0 z-30 border-b border-zinc-800 bg-[#09090B]/90 backdrop-blur">

        <div className="mx-auto flex h-16 max-w-[1800px] items-center justify-between px-4 sm:px-6">

          <div>

            <h1 className="text-2xl font-bold sm:text-3xl">
              CraftUI Builder
            </h1>

            <p className="hidden text-sm text-zinc-400 sm:block">
              Visual React + Tailwind Builder
            </p>

          </div>

          <div className="flex flex-wrap items-center gap-3">

            <button
              onClick={loadTemplate}
              className="rounded-xl bg-emerald-600 px-4 py-2 text-sm font-medium transition hover:bg-emerald-700"
            >
              Template
            </button>

            <button
              onClick={() => {
                navigator.clipboard.writeText(
                  exportReact(items)
                );

                alert("✅ React code copied!");
              }}
              className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-medium transition hover:bg-blue-700"
            >
              Export
            </button>

          </div>

        </div>

      </header>

      {/* Main Layout */}

      <div className="grid min-h-[calc(100vh-64px)] grid-cols-1 lg:grid-cols-[280px_1fr_320px]">

        {/* Sidebar */}

        <aside className="border-b border-zinc-800 lg:border-b-0 lg:border-r">

          <Sidebar
            components={availableComponents}
            onAdd={addComponent}
          />

        </aside>

        {/* Center */}

        <section className="overflow-auto bg-[#09090B] p-4 sm:p-6 lg:p-8">

          <Toolbar
            preview={preview}
            onPreview={() =>
              setPreview(!preview)
            }
            onClear={clearCanvas}
          />

          <div className="mb-8 rounded-2xl border border-zinc-800 bg-zinc-900/40 p-5">

            <h2 className="text-xl font-semibold">
              Canvas
            </h2>

            <p className="mt-2 text-sm text-zinc-500">
              Drag, edit and build visually with
              reusable components.
            </p>

          </div>

          <div className="rounded-3xl border border-zinc-800 bg-zinc-950 p-4 sm:p-6">

            <Canvas
              items={items}
              selectedId={selectedId}
              onSelect={setSelectedId}
            />

          </div>

        </section>

        {/* Right Panel */}

       {/* Right Panel */}

<aside className="border-t border-zinc-800 lg:border-l lg:border-t-0 bg-[#0d0d0f] overflow-auto">

  <PropertiesPanel
    selectedItem={selectedItem}
    onPaddingChange={(value) =>
      updateSelected({
        padding: value,
      })
    }
    onRadiusChange={(value) =>
      updateSelected({
        radius: value,
      })
    }
    onTitleChange={(value) =>
      updateSelected({
        title: value,
      })
    }
    onDescriptionChange={(value) =>
      updateSelected({
        description: value,
      })
    }
    onButtonTextChange={(value) =>
      updateSelected({
        buttonText: value,
      })
    }
    onMoveUp={moveUp}
    onMoveDown={moveDown}
    onDuplicate={duplicateComponent}
    onDelete={deleteComponent}
  />

</aside>
      </div>
    </main>
  );
}