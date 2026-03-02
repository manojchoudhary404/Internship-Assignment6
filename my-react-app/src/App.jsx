import { useState, useRef } from "react";

function App() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);
  const inputRef = useRef(null);

  // Add Task
  const addTask = () => {
    const trimmedTask = task.trim();

    if (!trimmedTask) return; // Prevent empty task

    const updatedTodos = [...todos, trimmedTask]
      .sort((a, b) => a.localeCompare(b)); // Ascending order

    setTodos(updatedTodos);
    setTask(""); // Clear input field

    inputRef.current.focus(); // Bonus UX: auto focus input
  };

  // Delete Task
  const deleteTask = (index) => {
    const updatedTodos = todos.filter((_, i) => i !== index);
    setTodos(updatedTodos);
  };

  // Allow Enter Key
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      addTask();
    }
  };

  return (
    <div>
      <h2>Todo List</h2>

      <input
        type="text"
        ref={inputRef}
        value={task}
        onChange={(e) => setTask(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Enter a task"
      />

      <button onClick={addTask}>Add</button>

      <ul>
        {todos.map((todo, index) => (
          <li key={index}>
            {todo}
            <button onClick={() => deleteTask(index)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;