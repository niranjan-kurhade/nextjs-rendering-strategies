"use client";

import { useEffect, useState } from "react";

export default function TodosCSR() {
  const [todos, setTodos] = useState([]);
  const [renderTime, setRenderTime] = useState("");

  useEffect(() => {
    const fetchTodos = async () => {
      const res = await fetch("https://jsonplaceholder.typicode.com/todos?_limit=5");
      const data = await res.json();
      setTodos(data);
      setRenderTime(new Date().toLocaleString());
    };
    fetchTodos();
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold">Client-Side Rendering (CSR)</h1>
      <p className="text-gray-600">Rendered at: {renderTime}</p>
      <ul className="list-disc pl-6 mt-4">
        {todos.map((todo) => (
          <li key={todo.id}>{todo.title}</li>
        ))}
      </ul>
    </div>
  );
}
