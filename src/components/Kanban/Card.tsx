import { CardType } from "./types";

export default function Card({ card }: { card: CardType }) {
  return (
    <div className="bg-white p-2 rounded shadow text-sm">
      {card.title}
    </div>
  );
}
