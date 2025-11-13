"use client";

import Link from "next/link";
import { useCallback, useState } from "react";

export default function AssignmentActions({ assignment }) {
  const [copied, setCopied] = useState(false);

  const handleStart = useCallback(() => {
    alert("Demo: Starting assignment workspace...");
  }, []);

  const handleSubmit = useCallback(() => {
    alert("Demo: Submission uploaded successfully!");
  }, []);

  const handleCopy = useCallback(async () => {
    try {
      const url = window.location.href;
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 1200);
    } catch {
      alert("Copy failed. Please copy manually.");
    }
  }, []);

  return (
    <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 12 }}>
      <button className="btn btn-primary" onClick={handleStart}>Start Now</button>
      <button className="btn btn-ghost" onClick={handleSubmit}>Demo Submit</button>
      <button className="btn ghost" onClick={handleCopy}>{copied ? "Copied!" : "Copy Share Link"}</button>
      {assignment?.resources?.length ? (
        <Link className="btn ghost" href="#resources">Resources</Link>
      ) : null}
    </div>
  );
}
