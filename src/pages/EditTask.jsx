import useForm from "../hooks/useForm";
import TaskForm from "../components/TaskForm";
import { useNavigate, useParams } from "react-router-dom";

export default function EditTask({ tasks, setTasks }) {
  const navigate = useNavigate();
  const { id } = useParams();
  const taskToEdit = tasks.find((t) => t.id === parseInt(id));

  const validate = (values) => {
    const errors = {};
    if (!values.title) errors.title = "Title is required";
    if (!values.priority) errors.priority = "Priority is required";
    if (!values.dueDate) errors.dueDate = "Due date is required";
    return errors;
  };

  const { values, errors, handleChange, handleSubmit, setValues } = useForm(
    { title: "", description: "", priority: "", dueDate: "" },
    validate,
    (formData) => {
      const updatedTasks = tasks.map((t) => (t.id === parseInt(id) ? { ...formData, id: t.id } : t));
      setTasks(updatedTasks);
      localStorage.setItem("tasks", JSON.stringify(updatedTasks));
      navigate("/");
    }
  );

  // Load existing data
  useEffect(() => {
    if (taskToEdit) setValues(taskToEdit);
  }, [taskToEdit, setValues]);

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold mb-4">Edit Task</h1>
      <TaskForm values={values} errors={errors} handleChange={handleChange} handleSubmit={handleSubmit} />
    </div>
  );
}
