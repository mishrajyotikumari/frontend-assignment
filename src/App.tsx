import KanbanBoard from "./components/Kanban/KanbanBoard";
import TreeView from "./components/TreeView/TreeView";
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
