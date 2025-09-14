import React, { useState, useEffect } from "react";
import Header from "./components/header";
import InsertTask from "./components/insert";
import TaskList from "./components/list";

function App() {
  const [tasks, setTasks] = useState([]);
  const [trash, setTrash] = useState([]);

  // Загружаем сохранённое при старте
  useEffect(() => {
    const savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
    const savedTrash = JSON.parse(localStorage.getItem("trash")) || [];
    setTasks(savedTasks);
    setTrash(savedTrash);
  }, []);

  // Сохраняем при изменении
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
    localStorage.setItem("trash", JSON.stringify(trash));
  }, [tasks, trash]);

  // Добавить задачу
  const addTask = (text) => {
    const newTask = { text, completed: false };
    setTasks([...tasks, newTask]);
  };

  // Переключить выполнено/не выполнено
  const toggleTask = (index) => {
    const newTasks = [...tasks];
    newTasks[index].completed = !newTasks[index].completed;
    setTasks(newTasks);
  };

  // Убрать в корзину
  const moveToTrash = (index) => {
    const taskToTrash = tasks[index];
    setTrash([...trash, taskToTrash]);
    setTasks(tasks.filter((_, i) => i !== index));
  };

  // Восстановить из корзины
  const restoreTask = (index) => {
    const taskToRestore = trash[index];
    setTasks([...tasks, taskToRestore]);
    setTrash(trash.filter((_, i) => i !== index));
  };

  // Полностью удалить из корзины
  const deleteForever = (index) => {
    setTrash(trash.filter((_, i) => i !== index));
  };

  return (
    <>
      <Header />
      <InsertTask addTask={addTask} />
      <TaskList tasks={tasks} toggleTask={toggleTask} moveToTrash={moveToTrash} />

      <section id="trash">
        <div className="container">
          <h2>Корзина</h2>
          {trash.length > 0 ? (
            <ul>
              {trash.map((task, index) => (
                <li key={index}>
                  {task.text}
                  <button onClick={() => restoreTask(index)}>♻ Восстановить</button>
                  <button onClick={() => deleteForever(index)}>❌ Удалить</button>
                </li>
              ))}
            </ul>
          ) : (
            <p>Корзина пуста</p>
          )}
        </div>
      </section>
    </>
  );
}

export default App;
