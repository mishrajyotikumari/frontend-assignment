// import TreeView from "./components/TreeView/TreeView";
// import KanbanBoard from "./components/Kanban/KanbanBoard";

import KanbanBoard from "./components/Kanban/KanbanBoard";
import TreeView from "./components/TreeView/TreeView";

// function App() {
//   return (
//     <div className="min-h-screen bg-gray-100 p-6">
//       <h1 className="text-2xl font-bold mb-6">Frontend Assignment Dashboard</h1>

//       <div className="grid grid-cols-12 gap-6">
//         {/* LEFT: TREE */}
//         <div className="col-span-4 bg-white rounded-lg shadow p-4">
//           <TreeView />
//         </div>

//         {/* RIGHT: KANBAN */}
//         <div className="col-span-8 bg-white rounded-lg shadow p-4">
//           <KanbanBoard />
//         </div>
//       </div>
//     </div>
//   );
// }
// function App() {
//   return (
//     <div className="h-screen bg-gray-100 p-6">
//       <h1 className="text-2xl font-bold mb-4">
//         Frontend Assignment Dashboard
//       </h1>

//       <div className="grid grid-cols-12 gap-6 h-[90%]">
//         <div className="col-span-4 bg-white rounded shadow p-4 overflow-auto">
//           <TreeView />
//         </div>

//         <div className="col-span-8 bg-white rounded shadow p-4 overflow-auto">
//           <KanbanBoard />
//         </div>
//       </div>
//     </div>
//   );
// }

// export default App;



export default function App() {
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-2xl font-bold mb-6">
        Frontend Assignment Dashboard
      </h1>

      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-5 bg-white p-4 rounded shadow">
          <TreeView />
        </div>

        <div className="col-span-7 bg-white p-4 rounded shadow">
          <KanbanBoard />
        </div>
      </div>
    </div>
  );
}
