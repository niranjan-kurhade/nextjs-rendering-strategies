export default function Home() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Next.js Rendering Strategies Demo</h1>
      <p className="text-gray-700">
        This demo shows how different rendering strategies in Next.js (App Router)
        behave using the <code>JSONPlaceholder</code> API.
      </p>
      <ul className="list-disc pl-6 mt-4 space-y-2">
        <li><b>CSR</b>: Client-Side Rendering</li>
        <li><b>SSR</b>: Server-Side Rendering</li>
        <li><b>SSG</b>: Static Site Generation</li>
        <li><b>ISR</b>: Incremental Static Regeneration</li>
      </ul>
    </div>
  );
}
