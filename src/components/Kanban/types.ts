export type ColumnType = "Todo" | "InProgress" | "Done";

export type CardType = {
  id: string;
  title: string;
};

export type BoardType = Record<ColumnType, CardType[]>;
