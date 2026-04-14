import React from "react";

type Tone = "green" | "orange" | "red";

export default function Badge({ tone, children }: { tone: Tone; children: React.ReactNode }) {
  return <span className={`badge badge-${tone}`}>{children}</span>;
}
