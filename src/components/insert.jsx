import React, { useState } from "react";

export default function InsertTask({ addTask }) {
  const [task, setTask] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (task.trim() === "") return;
    addTask(task); // send text only, App wraps it into {text, completed:false}
    setTask("");
  };

  return (
    <section id="insert">
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          placeholder="Введите задачу"
        />
        <button type="submit">Добавить</button>
      </form>
    </section>
  );
}
