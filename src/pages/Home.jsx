import { useState, useEffect } from "react";
import TaskTable from "../components/TaskTable";

export default function Home({ tasks, setTasks }) {
  const [filter, setFilter] = useState("");
  const [sortBy, setSortBy] = useState("");

  const handleDelete = (id) => {
    const updated = tasks.filter((t) => t.id !== id);
    setTasks(updated);
    localStorage.setItem("tasks", JSON.stringify(updated));
  };

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold mb-4">Task List</h1>
      <TaskTable
        tasks={tasks}
        onDelete={handleDelete}
        filter={filter}
        setFilter={setFilter}
        sortBy={sortBy}
        setSortBy={setSortBy}
      />
    </div>
  );
}
