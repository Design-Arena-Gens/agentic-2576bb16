"use client";

import Link from "next/link";
import { useCallback, useState } from "react";

export default function AssignmentCard({ assignment }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(async () => {
    try {
      const url = `${window.location.origin}/assignments/${assignment.slug}`;
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 1200);
    } catch {
      alert("Copy failed. You can copy the URL from the address bar after opening details.");
    }
  }, [assignment.slug]);

  const handleDemoSubmit = useCallback(() => {
    alert("Demo: Submission recorded! (No real data saved)");
  }, []);

  return (
    <article className="card">
      <div className="cardHeader">
        <div className="titleRow">
          <h3 className="assignTitle">{assignment.title}</h3>
        </div>
        <div className="badges">
          <span className="badge">{assignment.subject}</span>
          <span className="badge">{assignment.difficulty}</span>
        </div>
      </div>
      <p className="desc">{assignment.description}</p>
      <div className="cardActions">
        <Link className="btn btn-primary" href={`/assignments/${assignment.slug}`}>Start</Link>
        <Link className="btn btn-ghost" href={`/assignments/${assignment.slug}`}>Details</Link>
        <button className="btn ghost" onClick={handleCopy}>
          {copied ? "Copied!" : "Copy Link"}
        </button>
        <button className="btn ghost" onClick={handleDemoSubmit}>
          Demo Submit
        </button>
      </div>
    </article>
  );
}
