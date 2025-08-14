import React, { useState } from "react";
import { createTask } from "../../services/task_services";
import { toast } from "react-toastify";
import styles from "./AddTaskForm.module.css";
const AddTaskForm = ({ onAdd }) => {
  const [task, setTask] = useState({
    task_title: "",
    task_description: "",
    completed: false,
  });

  const handleAddTask = async (e) => {
    e.preventDefault();
    if (!task.task_title.trim() || !task.task_description.trim()) {
      toast.error("Title and description are required");
      return;
    }
    try {
      const created = await createTask(task);
      onAdd(created);
      setTask({ task_title: "", task_description: "", completed: false });
      toast.success("Task added successfully");
    } catch (err) {
      console.error(err);
      toast.error("Failed to add task");
    }
  };

  return (
    <div className={styles.formContainer}>
      <img
        src="/icons/taskIcon.png"
        alt="Add Task"
        className={styles.taskImage}
      />
      <p>THE KEY TO SUCCESS IS TIME MANAGEMENT</p>
      <p className={styles.formTitle}>Add New Task Here 👋</p>
      <form onSubmit={handleAddTask} className={styles.taskForm}>
        {/* Input Columns */}
        <div className={styles.inputColumn}>
          <input
            type="text"
            placeholder="Task title"
            value={task.task_title}
            onChange={(e) => setTask({ ...task, task_title: e.target.value })}
            className={styles.inputField}
            required
          />
          <input
            type="text"
            placeholder="Task description"
            value={task.task_description}
            onChange={(e) =>
              setTask({ ...task, task_description: e.target.value })
            }
            className={styles.inputField}
            required
          />
        </div>

        {/* Add Button */}
        <button type="submit" className={styles.addButton}>
          +
        </button>
      </form>
    </div>
  );
};

export default AddTaskForm;
