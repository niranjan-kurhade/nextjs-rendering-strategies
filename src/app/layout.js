import Link from "next/link";
import "./globals.css";

export const metadata = {
  title: "Next.js Rendering Strategies Demo",
  description: "CSR, SSR, SSG, ISR in Next.js App Router",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-50 text-gray-900">
        <nav className="bg-white shadow-md p-4">
          <ul className="flex space-x-6 font-medium">
            <li>
              <Link href="/" className="hover:text-blue-600">
                Home
              </Link>
            </li>
            <li>
              <Link href="/todos-csr" className="hover:text-blue-600">
                CSR
              </Link>
            </li>
            <li>
              <Link href="/todos-ssr" className="hover:text-blue-600">
                SSR
              </Link>
            </li>
            <li>
              <Link href="/todos-ssg" className="hover:text-blue-600">
                SSG
              </Link>
            </li>
            <li>
              <Link href="/todos-isr" className="hover:text-blue-600">
                ISR
              </Link>
            </li>
          </ul>
        </nav>
        <main className="max-w-3xl mx-auto mt-8">{children}</main>
      </body>
    </html>
  );
}
