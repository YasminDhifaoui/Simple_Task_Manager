import React from "react";
import { XMarkIcon } from "@heroicons/react/24/solid";
import styles from "./TaskList.module.css";

const TaskList = ({ tasks, onToggleComplete, onDelete }) => {
  if (tasks.length === 0) return <p>No tasks found</p>;

  const formatDate = (dateString) => {
    const options = {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    };
    return new Date(dateString).toLocaleString(undefined, options);
  };

  return (
    <div className={styles.listGroup}>
      <ul>
        {tasks.map((task, index) => {
          return (
            <li key={task.id} className={styles.listItem}>
              <div className={styles.taskLeft}>
                <input
                  type="checkbox"
                  checked={task.is_completed}
                  onChange={() => onToggleComplete(task)}
                  className={styles.checkbox}
                />
                <span
                  className={`${task.is_completed ? styles.completed : ""}`}
                >
                  <strong className={styles.taskTitle}>
                    {task.task_title}
                  </strong>
                  <span className={styles.taskDescription}>
                    {task.task_description}
                  </span>
                </span>
              </div>

              <div className={styles.taskRight}>
                {formatDate(task.created_at)}
              </div>

              <button
                className={styles.deleteButton}
                onClick={() => onDelete(task.id)}
              >
                <XMarkIcon className={styles.deleteButtonIcon} />
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default TaskList;
