import React, { createContext, useState } from "react";

export const TaskContext = createContext();

export function TaskProvider({ children }) {
  const [tasks, setTasks] = useState([]);
  const [history, setHistory] = useState([]);

  const addTask = (text) => {
    setTasks([...tasks, { text, completed: false }]);
  };

  const deleteTask = (index) => {
    const deletedTask = tasks[index];
    setHistory([...history, { ...deletedTask, deleted: true }]);
    setTasks(tasks.filter((_, i) => i !== index));
  };

  const completeTask = (index) => {
    const updatedTasks = tasks.map((task, i) =>
      i === index ? { ...task, completed: !task.completed } : task
    );
    if (!tasks[index].completed) {
      setHistory([...history, { ...tasks[index], completed: true }]);
    }
    setTasks(updatedTasks);
  };

  const deleteAllHistory = () => {
    setHistory([]);
  };

  return (
    <TaskContext.Provider
      value={{ tasks, addTask, deleteTask, completeTask, history, deleteAllHistory }}
    >
      {children}
    </TaskContext.Provider>
  );
}
