import React, { useContext, useState } from "react";
import { TaskContext } from "./TaskContext";

function Todo() {
  const { tasks, addTask, deleteTask, completeTask } = useContext(TaskContext);
  const [newTask, setNewTask] = useState("");

  return (
    <div className="page">
      <h1>To-Do List</h1>
      <div className="input-section">
        <input
          type="text"
          placeholder="Enter a task..."
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
        />
        <button
          onClick={() => {
            if (newTask.trim()) {
              addTask(newTask);
              setNewTask("");
            }
          }}
        >
          Add
        </button>
      </div>

      <ol className="task-list">
        {tasks.map((task, index) => (
          <li key={index}>
            <span
              style={{
                textDecoration: task.completed ? "line-through" : "none",
                color: task.completed ? "gray" : "black",
              }}
            >
              {task.text}
            </span>
            <div>
              <button onClick={() => completeTask(index)}>
                {task.completed ? "Undo" : "Complete"}
              </button>
              <button onClick={() => deleteTask(index)}>Delete</button>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
export default Todo