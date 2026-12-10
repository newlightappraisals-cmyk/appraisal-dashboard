/** Stages where the appraisal has left our desk; every other stage is outstanding. */
const FINISHED_STAGES = new Set(["delivered", "invoiced", "closed", "cancelled"]);
/** Stages where someone is actively working the file. */
const IN_PROGRESS_STAGES = new Set([
  "accepted",
  "scheduled",
  "inspection_complete",
  "analysis",
  "review",
  "report_draft",
]);

type JobLike = { workflow_stage: string; due_at: string | null };

export function isOutstanding(job: JobLike): boolean {
  return !FINISHED_STAGES.has(job.workflow_stage);
}

export function isInProgress(job: JobLike): boolean {
  return IN_PROGRESS_STAGES.has(job.workflow_stage);
}

export function isOverdue(job: JobLike, now: Date): boolean {
  if (!isOutstanding(job) || !job.due_at) return false;
  return new Date(job.due_at).getTime() < now.getTime();
}

/** Outstanding jobs, soonest due first; jobs with no due date go last. */
export function sortByDue<T extends JobLike>(jobs: T[]): T[] {
  return [...jobs].sort((a, b) => {
    if (!a.due_at) return b.due_at ? 1 : 0;
    if (!b.due_at) return -1;
    return new Date(a.due_at).getTime() - new Date(b.due_at).getTime();
  });
}

/** The street part of a typed address ("123 Main St, Surrey" -> "123 Main St"), used to look up records. */
export function addressSearchTerm(typed: string): string {
  return (typed.split(",")[0] ?? "").trim().replace(/\s+/g, " ");
}
