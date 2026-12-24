
import { useState } from "react";
import "./App.css";

const tasksList = ["FLutter development", "React development", "Node.js development", "Python development"];

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState(tasksList);
  const [editIndex, setEditIndex] = useState(null);

  // Create and Update Task
  const addTask = () => {
    if (task.trim() === "") {
      alert("Please enter a task");
      return;
    }

    if (editIndex !== null) {
      const updatedTasks = tasks.map((item, index) =>
        index === editIndex ? task : item
      );

      setTasks(updatedTasks);
      setEditIndex(null);
    } else {
      setTasks([...tasks, task]);
    }

    setTask("");
  };

  // Edit Task
  const editTask = (index) => {
    setTask(tasks[index]);
    setEditIndex(index);
  };

  // Delete Task
  const deleteTask = (index) => {
    const updatedTasks = tasks.filter(
      (item, i) => i !== index
    );

    setTasks(updatedTasks);

    if (editIndex === index) {
      setTask("");
      setEditIndex(null);
    } else if (editIndex !== null && editIndex > index) {
      setEditIndex(editIndex - 1);
    }
  };

  return (
    <div className="container">

      <h1>My To-Do List</h1>

      <div className="input-box">

        <input
          type="text"
          placeholder="Enter your task"
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />

        <button onClick={addTask}>
          {editIndex !== null ? "Update Task" : "Add Task"}
        </button>

      </div>

      <ul>
        {tasks.map((item, index) => (
          <li key={index}>

            <span>{item}</span>

            <button onClick={() => editTask(index)}>
              Edit
            </button>

            <button onClick={() => deleteTask(index)}>
              Delete
            </button>

          </li>
        ))}
      </ul>

    </div>
  );
}

export default App;
