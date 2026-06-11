import { CanvasItem } from "@/components/builder/types";

export function exportReact(items: CanvasItem[]) {
  return `
export default function Page() {

  return (

    <main>

      ${items
        .map((item) => {
          switch (item.type) {
            case "hero":
              return "<Hero />";

            case "button":
              return "<Button />";

            case "card":
              return "<Card />";

            default:
              return "";
          }
        })
        .join("\n      ")}

    </main>

  );

}
`;
}