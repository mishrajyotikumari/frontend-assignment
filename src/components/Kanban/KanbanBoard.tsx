import { useState } from "react";
import { BoardType, ColumnType, CardType } from "./types";
import { initialBoard } from "../../data/kanban-data";

export default function KanbanBoard() {
  const [board, setBoard] = useState<BoardType>(initialBoard);

  const onDrop = (
    fromCol: ColumnType,
    toCol: ColumnType,
    card: CardType
  ) => {
    setBoard((prev) => {
      const next = { ...prev };

      next[fromCol] = next[fromCol].filter((c) => c.id !== card.id);
      next[toCol] = [...next[toCol], card];

      return next;
    });
  };

  return (
    <>
      <h2 className="font-bold mb-4">🗂 Kanban Board</h2>

      <div className="grid grid-cols-3 gap-4">
        {(["Todo", "InProgress", "Done"] as ColumnType[]).map((col) => (
          <div
            key={col}
            className="bg-gray-50 p-3 rounded"
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              const card = JSON.parse(
                e.dataTransfer.getData("card")
              );
              const from = e.dataTransfer.getData(
                "from"
              ) as ColumnType;

              onDrop(from, col, card);
            }}
          >
            <h3 className="font-semibold mb-2">{col}</h3>

            {board[col].map((card) => (
              <div
                key={card.id}
                draggable
                onDragStart={(e) => {
                  e.dataTransfer.setData(
                    "card",
                    JSON.stringify(card)
                  );
                  e.dataTransfer.setData("from", col);
                }}
                className="bg-white p-2 mb-2 rounded shadow cursor-move"
              >
                {card.title}
              </div>
            ))}
          </div>
        ))}
      </div>
    </>
  );
}
