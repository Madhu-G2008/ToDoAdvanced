import React, { useContext } from "react";
import { TaskContext } from "../context/TaskContext";

function History() {
  const { history, deleteAllHistory } = useContext(TaskContext);

  return (
    <div className="full">
      <h1>History</h1>
      {history.length === 0 ? (
        <p>No history available.</p>
      ) : (
        <>
          <ol>
            {history.map((task, index) => (
              <li key={index}>{task.text}</li>
            ))}
          </ol>
          <button className="delete-button" onClick={deleteAllHistory}>
            Delete All History
          </button>
        </>
      )}
    </div>
  );
}

export default History;
