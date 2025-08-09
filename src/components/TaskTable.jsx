import { Link } from "react-router-dom";

export default function TaskTable({ tasks, onDelete, onEdit,filter, setFilter, sortBy, setSortBy }) {
  const filteredTasks = tasks
    .filter((t) => t.title.toLowerCase().includes(filter.toLowerCase()))
    .sort((a, b) => {
      if (sortBy === "title") return a.title.localeCompare(b.title);
      if (sortBy === "priority") return a.priority.localeCompare(b.priority);
      if (sortBy === "dueDate") return new Date(a.dueDate) - new Date(b.dueDate);
      return 0;
    });

  return (
    <div className="bg-gray-200 shadow rounded p-4">
      <div className="flex gap-2 mb-4">
        <input
          placeholder="Search..."
          className="border p-2 flex-1 rounded"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        />
        <select
          className="border p-2 rounded"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
        >
          <option value="">Sort By</option>
          <option value="title">Title</option>
          <option value="priority">Priority</option>
          <option value="dueDate">Due Date</option>
        </select>
      </div>

      <table className="w-full border">
        <thead>
          <tr className="bg-gray-100">
            <th className="border p-2">Title</th>
            <th className="border p-2">Priority</th>
            <th className="border p-2">Due Date</th>
            <th className="border p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredTasks.map((task) => (
            <tr key={task.id}>
              <td className="border p-2">{task.title}</td>
              <td className="border p-2">{task.priority}</td>
              <td className="border p-2">{task.dueDate}</td>
              <td className="border p-2 flex gap-2">
                {/* <Link to={`/edit/${task.id}`}  */}
                <button
                  onClick={() => onEdit(task.id)}
                className="bg-yellow-500 px-2 py-1 text-white rounded">
                  Edit
                </button>
                <button
                  onClick={() => onDelete(task.id)}
                  className="bg-red-500 px-2 py-1 text-white rounded"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
