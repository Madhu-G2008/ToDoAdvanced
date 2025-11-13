import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { TaskProvider } from "./context/TaskContext";
import Todo from "./pages/Todo";
import Completed from "./pages/Completed";
import History from "./pages/History";
import Header from "./Components/Header";
import "./index.css";

function App() {
  return (
    <TaskProvider>
      <Router>
        <Header />
        <Routes>
          <Route path="/" element={<Todo />} />
          <Route path="/completed" element={<Completed />} />
          <Route path="/history" element={<History />} />
        </Routes>
      </Router>
    </TaskProvider>
  );
}

export default App;
