export default function TaskForm({ values, errors, handleChange, handleSubmit }) {
  return (
    <form onSubmit={handleSubmit} className="space-y-4 bg-white shadow p-6 rounded">
      <div>
        <label className="block font-semibold">Title</label>
        <input
          name="title"
          value={values.title}
          onChange={handleChange}
          className="border p-2 w-full rounded"
        />
        {errors.title && <p className="text-red-500 text-sm">{errors.title}</p>}
      </div>

      <div>
        <label className="block font-semibold">Description</label>
        <textarea
          name="description"
          value={values.description}
          onChange={handleChange}
          className="border p-2 w-full rounded"
        />
      </div>

      <div>
        <label className="block font-semibold">Priority</label>
        <select
          name="priority"
          value={values.priority}
          onChange={handleChange}
          className="border p-2 w-full rounded"
        >
          <option value="">Select Priority</option>
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>
        {errors.priority && <p className="text-red-500 text-sm">{errors.priority}</p>}
      </div>

      <div>
        <label className="block font-semibold">Due Date</label>
        <input
          type="date"
          name="dueDate"
          value={values.dueDate}
          onChange={handleChange}
          className="border p-2 w-full rounded"
        />
        {errors.dueDate && <p className="text-red-500 text-sm">{errors.dueDate}</p>}
      </div>

      <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">
        Save Task
      </button>
    </form>
  );
}
