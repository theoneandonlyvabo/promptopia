"use client";

import { useState } from "react";
import { CheckIcon, FolderIcon } from "./landing-icons";

const refinements = {
  Original: (
    <>
      Write a comprehensive guide on <mark>React performance optimization</mark>{" "}
      for our <mark className="highlight-purple">technical blog</mark>. Deep
      dive into rendering cycles,{" "}
      <mark className="highlight-purple">useMemo</mark>,{" "}
      <mark className="highlight-purple">useCallback</mark>, and{" "}
      <mark className="highlight-purple">React.memo</mark>. Include profiling
      with React DevTools.
    </>
  ),
  Shorter: (
    <>
      Write a concise guide to <mark>React performance</mark>: rendering cycles,
      memoization, and profiling with React DevTools. Include{" "}
      <mark className="highlight-purple">practical code examples</mark>.
    </>
  ),
  "More detail": (
    <>
      Write an in-depth guide to <mark>React performance optimization</mark>.
      Explain reconciliation, memoization trade-offs, and{" "}
      <mark className="highlight-purple">React DevTools profiling</mark>.
      Include before-and-after code, measured results, and a checklist.
    </>
  ),
};

export function RefinementPreview() {
  const [mode, setMode] = useState<keyof typeof refinements>("Original");
  const [applied, setApplied] = useState(false);

  function refine(nextMode: keyof typeof refinements) {
    setMode(nextMode);
    setApplied(false);
  }

  return (
    <div className="preview-panel refinement-preview">
      <div className="preview-eyebrow">
        Enhanced prompt <span className="status-ready">Ready</span>
      </div>
      <p className="preview-copy" aria-live="polite">
        {refinements[mode]}
      </p>
      <div className="mt-4 flex flex-wrap items-center gap-2">
        {(["Shorter", "More detail"] as const).map((option) => (
          <button
            className="mini-button"
            key={option}
            aria-pressed={mode === option}
            onClick={() => refine(option)}
          >
            {option}
          </button>
        ))}
        <button
          className="mini-button ml-auto"
          onClick={() => refine("Original")}
        >
          Reset
        </button>
        <button
          className="mini-button mini-button-primary"
          onClick={() => setApplied(true)}
        >
          Apply <CheckIcon width="12" height="12" />
        </button>
      </div>
      <div className="preview-status" id="refinement-status" role="status">
        <span>
          {applied
            ? "Refinement applied to this example"
            : "Fine-tune it before you send"}
        </span>
        <CheckIcon />
      </div>
    </div>
  );
}

const workspaces = [
  {
    name: "E-commerce App",
    color: "blue",
    context:
      "Product catalog, checkout flows, and conversion goals. Every prompt starts with the right product context.",
  },
  {
    name: "Marketing Site",
    color: "purple",
    context:
      "Your brand voice, target audience, and campaign goals. Write copy that sounds like you, every time.",
  },
  {
    name: "SaaS Dashboard",
    color: "pink",
    context:
      "React, TypeScript, and Supabase. Build for B2B teams with a focus on clarity and performance.",
  },
  {
    name: "Mobile App",
    color: "green",
    context:
      "Mobile-first flows, touch interactions, and app navigation. Keep every answer focused on the small screen.",
  },
  {
    name: "API Docs",
    color: "amber",
    context:
      "Endpoints, request examples, and integration guides. Turn technical details into useful documentation.",
  },
];

export function WorkspacePreview() {
  const [selected, setSelected] = useState("SaaS Dashboard");
  const active = workspaces.find((workspace) => workspace.name === selected)!;

  return (
    <div className="workspace-preview">
      <div
        className="workspace-cloud"
        role="group"
        aria-label="Example workspaces"
      >
        {workspaces.map((workspace) => (
          <button
            key={workspace.name}
            className={`workspace-chip workspace-${workspace.color}`}
            aria-pressed={selected === workspace.name}
            onClick={() => setSelected(workspace.name)}
          >
            <FolderIcon /> {workspace.name}
          </button>
        ))}
      </div>
      <p
        id="workspace-context"
        className="workspace-context"
        aria-live="polite"
      >
        {active.context}
      </p>
    </div>
  );
}
