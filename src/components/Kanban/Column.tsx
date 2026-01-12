import Card from "./Card";
import { CardType } from "./types";

export default function Column({
  title,
  cards,
}: {
  title: string;
  cards: CardType[];
}) {
  return (
    <div className="bg-gray-50 p-3 rounded">
      <h3 className="font-semibold mb-2">{title}</h3>
      <div className="space-y-2">
        {cards.map((c) => (
          <Card key={c.id} card={c} />
        ))}
      </div>
    </div>
  );
}
