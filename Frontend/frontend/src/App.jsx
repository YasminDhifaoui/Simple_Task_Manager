import React, { useState, useEffect } from "react";
import { getTasks, updateTask, deleteTask } from "./services/task_services";
import { ToastContainer, toast } from "react-toastify";
import styles from "./App.module.css";
import TaskList from "./components/TaskList/TaskList";
import AddTaskForm from "./components/AddTaskForm/AddTaskForm";

const App = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    setLoading(true);
    try {
      const data = await getTasks();
      setTasks(data);
      setError("");
    } catch {
      setError("Failed to fetch tasks");
    } finally {
      setLoading(false);
    }
  };

  const handleAddTask = (newTask) => {
    setTasks((prev) => [newTask, ...prev]);
    fetchTasks();
  };

  const handleToggleComplete = async (task) => {
    try {
      const updated = await updateTask(task.id, {
        ...task,
        is_completed: !task.is_completed,
      });
      setTasks((prev) => prev.map((t) => (t.id === task.id ? updated : t)));
    } catch {
      toast.error("Failed to update task");
    }
  };

  const handleDeleteTask = async (id) => {
    try {
      await deleteTask(id);
      setTasks((prev) => prev.filter((t) => t.id !== id));
      toast.success("Task deleted successfully");
    } catch {
      toast.error("Failed to delete task");
    }
  };

  return (
    <div className="{styles.container}">
      <ToastContainer />
      <h1 className={styles.header}>Task Manager</h1>

      {error && <p style={{ color: "red" }}>{error}</p>}
      {loading ? (
        <p>Loading...</p>
      ) : (
        <>
          <div className={styles.main}>
            <div className={styles.formContainer}>
              <AddTaskForm onAdd={handleAddTask} />
            </div>
            <div className={styles.listContainer}>
              <TaskList
                tasks={tasks}
                onToggleComplete={handleToggleComplete}
                onDelete={handleDeleteTask}
              />
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default App;
