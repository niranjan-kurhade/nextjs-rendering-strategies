export const dynamic = "force-dynamic"; 

export default async function TodosSSR() {
  const res = await fetch("https://jsonplaceholder.typicode.com/todos?_limit=5", {
    cache: "no-store",
  });
  const todos = await res.json();
  const renderTime = new Date().toLocaleString();

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold">Server-Side Rendering (SSR)</h1>
      <p className="text-gray-600">Server rendered at: {renderTime}</p>
      <ul className="list-disc pl-6 mt-4">
        {todos.map((todo) => (
          <li key={todo.id}>{todo.title}</li>
        ))}
      </ul>
    </div>
  );
}
