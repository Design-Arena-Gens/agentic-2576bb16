import assignments from "../../../lib/assignments";
import Link from "next/link";
import AssignmentActions from "../../../components/AssignmentActions";

export async function generateStaticParams() {
  return assignments.map((a) => ({ slug: a.slug }));
}

export default function AssignmentPage({ params }) {
  const assignment = assignments.find((a) => a.slug === params.slug);
  if (!assignment) {
    return (
      <main className="container">
        <h1>Assignment not found</h1>
        <Link className="btn btn-ghost" href="/">Go back</Link>
      </main>
    );
  }

  return (
    <main className="container">
      <Link className="btn btn-ghost" href="/">? Back</Link>
      <header className="hero" style={{ paddingTop: 16 }}>
        <h1 className="title" style={{ marginBottom: 0 }}>{assignment.title}</h1>
        <p className="subtitle" style={{ marginTop: 8 }}>
          {assignment.subject} ? {assignment.difficulty} ? Due {new Date(assignment.dueDate).toLocaleDateString()}
        </p>
        <AssignmentActions assignment={assignment} />
      </header>

      <section className="about">
        <h2>Overview</h2>
        <p>{assignment.description}</p>
      </section>

      {assignment.resources?.length ? (
        <section id="resources" className="about" style={{ marginTop: 24 }}>
          <h2>Resources</h2>
          <ul>
            {assignment.resources.map((r) => (
              <li key={r.href} style={{ margin: "8px 0" }}>
                <a className="btn ghost" href={r.href} target="_blank" rel="noreferrer">{r.label}</a>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </main>
  );
}
