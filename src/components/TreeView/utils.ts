import { TreeNodeType } from "./types";

export const deleteNode = (
  node: TreeNodeType | null,
  id: string
): TreeNodeType | null => {
  if (!node) return null;
  if (node.id === id) return null;

  return {
    ...node,
    children: node.children
      ?.map((child) => deleteNode(child, id))
      .filter(Boolean) as TreeNodeType[],
  };
};

export const updateNode = (
  node: TreeNodeType,
  id: string,
  label: string
): TreeNodeType => {
  if (node.id === id) return { ...node, label };

  return {
    ...node,
    children: node.children?.map((c) => updateNode(c, id, label)),
  };
};

export const addChild = (
  node: TreeNodeType,
  parentId: string
): TreeNodeType => {
  if (node.id === parentId) {
    return {
      ...node,
      children: [
        ...(node.children || []),
        {
          id: Date.now().toString(),
          label: "New Node",
          children: [],
        },
      ],
    };
  }

  return {
    ...node,
    children: node.children?.map((c) => addChild(c, parentId)),
  };
};
