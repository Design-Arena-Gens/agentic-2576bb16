import Link from "next/link";

export default function NotFound() {
  return (
    <main className="container">
      <h1>404 - Page Not Found</h1>
      <p className="subtitle">The page you were looking for does not exist.</p>
      <Link href="/" className="btn btn-primary">Go Home</Link>
    </main>
  );
}
