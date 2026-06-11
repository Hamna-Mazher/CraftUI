import { CanvasItem } from "./types";

export const landingTemplate: CanvasItem[] = [
  {
    id: crypto.randomUUID(),
    type: "hero",
    padding: 32,
    radius: 24,
    title: "Build Faster",
    description: "Create beautiful interfaces visually.",
    buttonText: "Start Now",
  },

  {
    id: crypto.randomUUID(),
    type: "card",
    padding: 24,
    radius: 24,
    title: "Modern UI",
    description: "Reusable production-ready components.",
    buttonText: "",
  },

  {
    id: crypto.randomUUID(),
    type: "button",
    padding: 20,
    radius: 20,
    title: "",
    description: "",
    buttonText: "Get Started",
  },
];