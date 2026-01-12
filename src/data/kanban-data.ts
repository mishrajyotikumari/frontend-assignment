import { BoardType } from "../components/Kanban/types";

export const initialBoard: BoardType = {
  Todo: [
    { id: "1", title: "Create project setup" },
    { id: "2", title: "Design UI" },
  ],
  InProgress: [{ id: "3", title: "Implement Tree View" }],
  Done: [{ id: "4", title: "Finalize requirements" }],
};
