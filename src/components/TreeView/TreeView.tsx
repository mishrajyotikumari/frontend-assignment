import { useState } from "react";
import TreeNode from "./TreeNode";
import { TreeNodeType } from "./types";

const initialTree: TreeNodeType = {
  id: "root",
  label: "Root",
  expanded: true,
  children: [],
};

export default function TreeView() {
  const [tree, setTree] = useState<TreeNodeType>(initialTree);

  const walk = (
    node: TreeNodeType,
    cb: (n: TreeNodeType) => TreeNodeType | null
  ): TreeNodeType | null => {
    const res = cb(node);
    if (!res) return null;

    return {
      ...res,
      children: res.children
        ?.map((c) => (c ? walk(c, cb) : null))
        .filter(Boolean) as TreeNodeType[],
    };
  };

  const findAndRemove = (
    node: TreeNodeType,
    id: string
  ): [TreeNodeType | null, TreeNodeType | null] => {
    if (!node.children) return [node, null];

    const idx = node.children.findIndex((c) => c.id === id);
    if (idx !== -1) {
      const removed = node.children[idx];
      const children = [...node.children];
      children.splice(idx, 1);
      return [{ ...node, children }, removed];
    }

    for (let i = 0; i < node.children.length; i++) {
      const [updated, removed] = findAndRemove(node.children[i], id);
      if (removed)
        return [
          {
            ...node,
            children: node.children.map((c, j) =>
              j === i ? updated! : c
            ),
          },
          removed,
        ];
    }
    return [node, null];
  };

  return (
    <>
      <h2 className="font-bold mb-2">🌳 Tree View</h2>

      <TreeNode
        node={tree}
        isRoot
        onAdd={(id) =>
          setTree((t) =>
            walk(t, (n) =>
              n.id === id
                ? {
                    ...n,
                    expanded: true,
                    children: [
                      ...(n.children || []),
                      { id: Date.now().toString(), label: "New Node" },
                    ],
                  }
                : n
            )!
          )
        }
        onDelete={(id) =>
          setTree((t) => walk(t, (n) => (n.id === id ? null : n))!)
        }
        onUpdate={(id, label) =>
          setTree((t) =>
            walk(t, (n) => (n.id === id ? { ...n, label } : n))!
          )
        }
        onToggle={(id) =>
          setTree((t) =>
            walk(t, (n) =>
              n.id === id ? { ...n, expanded: !n.expanded } : n
            )!
          )
        }
        onMove={(dragId, dropId) =>
          setTree((t) => {
            const [without, moved] = findAndRemove(t, dragId);
            if (!moved) return t;
            return walk(without!, (n) =>
              n.id === dropId
                ? {
                    ...n,
                    expanded: true,
                    children: [...(n.children || []), moved],
                  }
                : n
            )!;
          })
        }
      />
    </>
  );
}




