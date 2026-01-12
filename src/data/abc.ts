import { TreeNodeType } from "../components/TreeView/types";

export const initialTree: TreeNodeType = {
  id: "root",
  label: "Root",
  children: [
    {
      id: "1",
      label: "Child 1",
      children: [
        { id: "1-1", label: "Lazy Child 1" },
        { id: "1-2", label: "Lazy Child 2" }
      ]
    },
    {
      id: "2",
      label: "Child 2"
    }
  ]
};
