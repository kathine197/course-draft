import "./globals.css";
import Link from "next/link";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="border-b bg-white">
          <div className="container flex items-center justify-between py-4">
            <Link href="/" className="text-lg font-semibold">Course Draft CMS</Link>
            <nav className="flex gap-3">
              <Link className="btn-secondary" href="/courses">Courses</Link>
              <Link className="btn-secondary" href="/lessons">Lessons</Link>
            </nav>
          </div>
        </header>
        <main className="container">{children}</main>
      </body>
    </html>
  );
}
