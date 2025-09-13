export const dynamic = "force-static";

export default async function TodosSSG() {
  const res = await fetch("https://jsonplaceholder.typicode.com/todos?_limit=5", {
    cache: "force-cache",
  });
  const todos = await res.json();
  const buildTime = new Date().toLocaleString();

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold">Static Site Generation (SSG)</h1>
      <p className="text-gray-600">Page built at: {buildTime}</p>
      <ul className="list-disc pl-6 mt-4">
        {todos.map((todo) => (
          <li key={todo.id}>{todo.title}</li>
        ))}
      </ul>
    </div>
  );
}
