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




// import { useState } from "react";
// import TreeNodeComponent from "./TreeNode";
// import { TreeNode } from "./types";

// const initialTree: TreeNode = {
//   id: "root",
//   label: "Root",
//   children: [
//     {
//       id: "c1",
//       label: "Child 1",
//       children: [
//         { id: "l1", label: "Lazy Child 1" },
//         { id: "l2", label: "Lazy Child 2" }
//       ]
//     },
//     {
//       id: "c2",
//       label: "Child 2",
//       children: [
//         { id: "l3", label: "Lazy Child 1" },
//         { id: "l4", label: "Lazy Child 2" }
//       ]
//     }
//   ]
// };

// const TreeView = () => {
//   const [tree, setTree] = useState<TreeNode>(initialTree);

//   const onUpdate = (id: string, value: string) => {
//     const updateNode = (node: TreeNode): TreeNode => {
//       if (node.id === id) return { ...node, label: value };
//       return {
//         ...node,
//         children: node.children?.map(updateNode)
//       };
//     };
//     setTree(updateNode(tree));
//   };

//   const onAdd = (id: string) => {
//     const addNode = (node: TreeNode): TreeNode => {
//       if (node.id === id) {
//         return {
//           ...node,
//           children: [
//             ...(node.children || []),
//             { id: Date.now().toString(), label: "New Node" }
//           ]
//         };
//       }
//       return {
//         ...node,
//         children: node.children?.map(addNode)
//       };
//     };
//     setTree(addNode(tree));
//   };

//   const onDelete = (id: string) => {
//     const removeNode = (node: TreeNode): TreeNode | null => {
//       if (node.id === id) return null;
//       return {
//         ...node,
//         children: node.children
//           ?.map(removeNode)
//           .filter(Boolean) as TreeNode[]
//       };
//     };
//     setTree(removeNode(tree)!);
//   };

//   return (
//     <div>
//       <h2 className="font-bold mb-2">🌳 Tree View</h2>
//       <TreeNodeComponent
//         node={tree}
//         onAdd={onAdd}
//         onDelete={onDelete}
//         onUpdate={onUpdate}
//       />
//     </div>
//   );
// };

// export default TreeView;
