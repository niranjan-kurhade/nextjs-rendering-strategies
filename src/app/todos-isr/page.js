export default async function TodosISR() {
  const res = await fetch("https://jsonplaceholder.typicode.com/todos?_limit=5", {
    next: { revalidate: 10 },
  });
  const todos = await res.json();
  const genTime = new Date().toLocaleString();

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold">Incremental Static Regeneration (ISR)</h1>
      <p className="text-gray-600">
        Page generated at: {genTime} <br />
        (Revalidates every 10s)
      </p>
      <ul className="list-disc pl-6 mt-4">
        {todos.map((todo) => (
          <li key={todo.id}>{todo.title}</li>
        ))}
      </ul>
    </div>
  );
}
