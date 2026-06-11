import HeroPreview from "./preview/HeroPreview";
import ButtonPreview from "./preview/ButtonPreview";
import CardPreview from "./preview/CardPreview";

export const availableComponents = [
  {
    id: "hero",
    name: "Hero",
  },
  {
    id: "button",
    name: "Button",
  },
  {
    id: "card",
    name: "Card",
  },
];

export const componentMap = {
  hero: HeroPreview,
  button: ButtonPreview,
  card: CardPreview,
};