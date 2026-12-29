"use client";

import React from "react";
import { AppShell } from "@/components/AppShell";
import { ToolkitSection } from "@/components/ToolkitSection";
import { useTracker } from "@/components/TrackerProvider";

export default function ToolkitPage() {
  const {
    state,
    addLog,
    deleteLog,
    toggleInterviewDone,
    updateMetrics,
    addLink,
    deleteLink,
  } = useTracker();

  return (
    <AppShell pageTitle="04 · Agent Playbook, Logs & Vault">
      <ToolkitSection
        logs={state.logs}
        links={state.links}
        metrics={state.metrics}
        interviewDone={state.interviewDone}
        onAddLog={addLog}
        onDeleteLog={deleteLog}
        onToggleInterview={toggleInterviewDone}
        onUpdateMetrics={updateMetrics}
        onAddLink={addLink}
        onDeleteLink={deleteLink}
      />
    </AppShell>
  );
}
