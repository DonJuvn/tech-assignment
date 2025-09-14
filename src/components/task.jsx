import React from "react";

export default function TaskItem({ task, index, toggleTask, moveToTrash }) {
  return (
    <li className={`task-item ${task.completed ? "completed" : ""}`}>
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => toggleTask(index)}
      />
      <span>{task.text}</span>
      <button onClick={() => moveToTrash(index)}>В корзину 🗑</button>
    </li>
  );
}
