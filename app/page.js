import Link from "next/link";
import assignments from "../lib/assignments";
import "./globals.css";
import AssignmentCard from "../components/AssignmentCard";

export default function Home() {
  return (
    <main className="container">
      <header className="hero">
        <div className="brand">?? ScholarHub</div>
        <h1 className="title">Assignments Dashboard</h1>
        <p className="subtitle">
          Explore upcoming and past assignments. Buttons work for the demo.
        </p>
        <div className="actions">
          <Link href="#assignments" className="btn btn-primary">Browse Assignments</Link>
          <a href="#about" className="btn btn-ghost">About</a>
        </div>
      </header>

      <section id="assignments" className="grid">
        {assignments.map((a) => (
          <AssignmentCard key={a.slug} assignment={a} />
        ))}
      </section>

      <section id="about" className="about">
        <h2>About This Demo</h2>
        <p>
          This is a demo landing page for a school website. It includes multiple
          sample assignments with working navigation and demo actions suitable for
          presentations.
        </p>
      </section>

      <footer className="footer">
        <span>? {new Date().getFullYear()} ScholarHub</span>
        <a href="https://vercel.com" target="_blank" rel="noreferrer">
          Deployed on Vercel
        </a>
      </footer>
    </main>
  );
}
