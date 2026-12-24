import { useState } from "react";
import "./App.css";

const tasksList = [
  { id: 1, text: "Flutter development" },
  { id: 2, text: "React development" },
  { id: 3, text: "Node.js development" },
  { id: 4, text: "Python development" },
];

function App() {
  const [task, setTask] = useState({ id: null, text: "" });
  const [tasks, setTasks] = useState(tasksList);
  const [editIndex, setEditIndex] = useState(null);

  // Create and Update Task
  const addTask = () => {
    if (task.text.trim() === "") {
      alert("Please enter a task");
      return;
    }

    if (editIndex !== null) {
      const updatedTasks = tasks.map((item, index) =>
        index === editIndex ? task : item,
      );

      setTasks(updatedTasks);
      setEditIndex(null);
    } else {
      const id = tasks.length > 0 ? Math.max(...tasks.map((t) => t.id)) : 0;
      task.id = id + 1;
      setTasks([...tasks, task]);
    }

    setTask({ id: null, text: "" });
  };

  // Edit Task
  const editTask = (index) => {
    setTask(tasks[index]);
    setEditIndex(index);
  };

  // Delete Task
  const deleteTask = (index) => {
    const updatedTasks = tasks.filter((item, i) => i !== index);

    setTasks(updatedTasks);

    if (editIndex === index) {
      setTask({ id: null, text: "" });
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
          value={task.text}
          onChange={(e) => setTask({ ...task, text: e.target.value })}
        />

        <button onClick={addTask}>
          {editIndex !== null ? "Update Task" : "Add Task"}
        </button>
      </div>

      <ul>
        {tasks.map((item, index) => (
          <li key={index}>
            <span>{item.text}</span>

            <button onClick={() => editTask(index)}>Edit</button>

            <button onClick={() => deleteTask(index)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
