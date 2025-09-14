import React from "react";
import TaskItem from "./task";

export default function TaskList({ tasks, toggleTask, moveToTrash }) {
  return (
    <section id="task-list">
      <div className="container">
        <h2>Список задач</h2>
        {tasks.length > 0 ? (
          <ul>
            {tasks.map((task, index) => (
              <TaskItem
                key={index}
                task={task}
                index={index}
                toggleTask={toggleTask}
                moveToTrash={moveToTrash}
              />
            ))}
          </ul>
        ) : (
          <p>Задач пока нет</p>
        )}
      </div>
    </section>
  );
}
