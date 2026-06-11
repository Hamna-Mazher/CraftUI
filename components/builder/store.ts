"use client";

import { useState } from "react";

export interface CanvasItem {
  id: string;
  type: "hero" | "button" | "card";
  padding: number;
  radius: number;
}

export function useBuilderStore() {
  const [items, setItems] = useState<CanvasItem[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  function addItem(type: CanvasItem["type"]) {
    const item: CanvasItem = {
      id: crypto.randomUUID(),
      type,
      padding: 32,
      radius: 24,
    };

    setItems((prev) => [...prev, item]);
    setSelectedId(item.id);
  }

  function removeItem(id: string) {
    setItems((prev) => prev.filter((item) => item.id !== id));

    if (selectedId === id) {
      setSelectedId(null);
    }
  }

  function duplicateItem(id: string) {
    const current = items.find((item) => item.id === id);

    if (!current) return;

    const copy = {
      ...current,
      id: crypto.randomUUID(),
    };

    setItems((prev) => [...prev, copy]);
  }

  function updateItem(
    id: string,
    values: Partial<CanvasItem>
  ) {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, ...values } : item
      )
    );
  }

  return {
    items,
    selectedId,
    setSelectedId,
    addItem,
    removeItem,
    duplicateItem,
    updateItem,
  };
}