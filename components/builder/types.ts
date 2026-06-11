export interface CanvasItem {
  id: string;
  type: "hero" | "button" | "card";

  padding: number;
  radius: number;

  title: string;
  description: string;
  buttonText: string;
}