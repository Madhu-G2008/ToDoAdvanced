import React, { useContext } from "react";
import { TaskContext } from "../context/TaskContext";

function Completed() {
  const { tasks } = useContext(TaskContext);
  const completedTasks = tasks.filter((task) => task.completed);

  return (
    <div className="full">
      <h1>Completed Tasks</h1>
      {completedTasks.length === 0 ? (
        <p>No completed tasks yet.</p>
      ) : (
        <ol>
          {completedTasks.map((task, i) => (
            <li key={i}>{task.text}</li>
          ))}
        </ol>
      )}
    </div>
  );
}

export default Completed;
