import { useState } from "react";
import { TreeNodeType } from "./types";

type Props = {
  node: TreeNodeType;
  onAdd: (id: string) => void;
  onDelete: (id: string) => void;
  onUpdate: (id: string, label: string) => void;
  onToggle: (id: string) => void;
  onMove: (dragId: string, dropId: string) => void;
  isRoot?: boolean;
};

export default function TreeNode({
  node,
  onAdd,
  onDelete,
  onUpdate,
  onToggle,
  onMove,
  isRoot,
}: Props) {
  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState(node.label);

  return (
    <div
      className="relative ml-6 border-l border-gray-300 pl-4 mt-2"
      draggable={!isRoot}
      onDragStart={(e) => e.dataTransfer.setData("nodeId", node.id)}
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => {
        const dragId = e.dataTransfer.getData("nodeId");
        if (dragId && dragId !== node.id) onMove(dragId, node.id);
      }}
    >
      <span className="absolute -left-2 top-3 w-3 h-3 bg-green-500 rounded-full" />

      <div className="flex items-center gap-2">
        {node.children && (
          <button onClick={() => onToggle(node.id)} className="text-xs w-5">
            {node.expanded ? "▾" : "▸"}
          </button>
        )}

        {editing ? (
          <input
            className="border px-1 text-sm"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onBlur={() => {
              onUpdate(node.id, value);
              setEditing(false);
            }}
            autoFocus
          />
        ) : (
          <span onDoubleClick={() => setEditing(true)} className="cursor-pointer">
            {node.label}
          </span>
        )}

        <button
          onClick={() => onAdd(node.id)}
          className="bg-green-500 text-white px-2 rounded text-xs"
        >
          +
        </button>

        {!isRoot && (
          <button
            onClick={() => onDelete(node.id)}
            className="bg-red-500 text-white px-2 rounded text-xs"
          >
            x
          </button>
        )}
      </div>

      {node.expanded &&
        node.children?.map(
          (child) =>
            child && (
              <TreeNode
                key={child.id}
                node={child}
                onAdd={onAdd}
                onDelete={onDelete}
                onUpdate={onUpdate}
                onToggle={onToggle}
                onMove={onMove}
              />
            )
        )}
    </div>
  );
}


// import { useState } from "react";
// import { TreeNode } from "./types";

// type Props = {
//   node: TreeNode;
//   onAdd: (id: string) => void;
//   onDelete: (id: string) => void;
//   onUpdate: (id: string, value: string) => void;
// };

// const TreeNodeComponent = ({ node, onAdd, onDelete, onUpdate }: Props) => {
//   const [editing, setEditing] = useState(false);
//   const [value, setValue] = useState(node.label);

//   return (
//     <div className="ml-4 mb-2">
//       <div className="flex items-center gap-2">
//         {editing ? (
//           <input
//             value={value}
//             onChange={(e) => setValue(e.target.value)}
//             onBlur={() => {
//               onUpdate(node.id, value);
//               setEditing(false);
//             }}
//             className="border px-1 text-sm"
//             autoFocus
//           />
//         ) : (
//           <span
//             className="cursor-pointer"
//             onDoubleClick={() => setEditing(true)}
//           >
//             {node.label}
//           </span>
//         )}

//         <button
//           onClick={() => onAdd(node.id)}
//           className="bg-green-500 text-white px-2 rounded text-xs"
//         >
//           +
//         </button>

//         <button
//           onClick={() => onDelete(node.id)}
//           className="bg-red-500 text-white px-2 rounded text-xs"
//         >
//           x
//         </button>
//       </div>

//       {node.children?.map((child) => (
//         <TreeNodeComponent
//           key={child.id}
//           node={child}
//           onAdd={onAdd}
//           onDelete={onDelete}
//           onUpdate={onUpdate}
//         />
//       ))}
//     </div>
//   );
// };

// export default TreeNodeComponent;
