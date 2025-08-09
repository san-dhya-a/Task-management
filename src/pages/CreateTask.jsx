import useForm from "../hooks/useForm";
import TaskForm from "../components/TaskForm";
import { useNavigate } from "react-router-dom";

export default function CreateTask({ tasks, setTasks }) {
  const navigate = useNavigate();

  const validate = (values) => {
    const errors = {};
    if (!values.title) errors.title = "Title is required";
    if (!values.priority) errors.priority = "Priority is required";
    if (!values.dueDate) errors.dueDate = "Due date is required";
    return errors;
  };

  const { values, errors, handleChange, handleSubmit } = useForm(
    { title: "", description: "", priority: "", dueDate: "" },
    validate,
    (formData) => {
      const newTask = { ...formData, id: Date.now() };
      const updated = [...tasks, newTask];
      setTasks(updated);
      localStorage.setItem("tasks", JSON.stringify(updated));
      navigate("/");
    }
  );

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold mb-4">Create Task</h1>
      <TaskForm values={values} errors={errors} handleChange={handleChange} handleSubmit={handleSubmit} />
    </div>
  );
}
