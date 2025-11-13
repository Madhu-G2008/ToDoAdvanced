import React, { useContext, useState } from "react";
import { TaskContext } from "../context/TaskContext";

function Todo() {
  const { tasks, addTask, deleteTask, completeTask } = useContext(TaskContext);
  const [newTask, setNewTask] = useState("");

  return (
    <div className="full">
      <div className="to-do">
        <h1>Task Manager</h1>
        <div className="input-section">
          <input
            type="text"
            placeholder="Enter a task..."
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
          />
          <button
            className="add-button"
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

        <ol>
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
                <button
                  className="completed-button"
                  onClick={() => completeTask(index)}
                >
                  {task.completed ? "Undo" : "Complete"}
                </button>
                <button
                  className="delete-button"
                  onClick={() => deleteTask(index)}
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

export default Todo;
