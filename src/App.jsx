import React, { useState } from "react";

const App = () => {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);

  const addTask = () => {
    if (task.trim() === "") return;
    setTodos([...todos, { id: Date.now(), text: task, completed: false }]);
    setTask("");
  };

  const toggleComplete = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTask = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white p-6 rounded-xl shadow-md w-full max-w-md">
        <h1 className="text-2xl font-bold mb-4 text-center">Todo List</h1>

        {/* Input Section */}
        <div className="flex gap-2 mb-4">
          <input
            type="text"
            className="grow border rounded-lg px-3 py-2 outline-none"
            placeholder="Enter a task..."
            value={task}
            onChange={(e) => setTask(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addTask()}
          />

          <button
            onClick={addTask}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
          >
            Add
          </button>
        </div>

        {/* Todo List */}
        <ul>
          {todos.map((todo) => (
            <li
              key={todo.id}
              onClick={() => toggleComplete(todo.id)}
              className="flex justify-between items-center bg-gray-50 p-3 rounded-lg mb-2 shadow cursor-pointer"
            >
              <div className="flex items-center gap-3">
                {/* Tick Box */}
                <div
                  className={`w-5 h-5 border-2 rounded-full flex items-center justify-center transition-all ${
                    todo.completed
                      ? "bg-green-500 border-green-500"
                      : "border-gray-400"
                  }`}
                >
                  {todo.completed && (
                    <span className="text-white text-sm">✔</span>
                  )}
                </div>

                {/* Task Text */}
                <span
                  className={`text-lg ${
                    todo.completed ? "line-through text-gray-500" : ""
                  }`}
                >
                  {todo.text}
                </span>
              </div>

              {/* Delete Button */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  deleteTask(todo.id);
                }}
                className="text-red-600 hover:text-red-800 font-bold"
              >
                X
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default App;
