import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { Plus } from "lucide-react";
import { useState } from "react";
import { z } from "zod";

import { ChoiceSelect, EmptyNote, PageHeader, choices } from "@/components/app/bits";
import { JobFormDialog } from "@/components/app/job-form-dialog";
import { JobsTable } from "@/components/app/jobs-table";
import { RouteError } from "@/components/app/route-states";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useMembership } from "@/hooks/use-membership";
import { JOB_STAGES, jobsQuery } from "@/lib/appraisal-data";

const ALL_STAGES = "all";
const stageOptions = [{ value: ALL_STAGES, label: "All stages" }, ...choices(JOB_STAGES)];

export const Route = createFileRoute("/_authenticated/jobs/")({
  validateSearch: z.object({ q: z.string().optional(), stage: z.string().optional() }),
  loader: ({ context }) => context.queryClient.ensureQueryData(jobsQuery()),
  head: () => ({
    meta: [
      { title: "Appraisal jobs — Appraisal Dashboard" },
      { name: "description", content: "Every appraisal job and where it stands." },
      { property: "og:title", content: "Appraisal jobs — Appraisal Dashboard" },
      { property: "og:description", content: "Every appraisal job and where it stands." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  errorComponent: RouteError,
  notFoundComponent: () => <EmptyNote>Nothing here.</EmptyNote>,
  component: JobsPage,
});

function JobsPage() {
  const { q = "", stage } = Route.useSearch();
  const navigate = Route.useNavigate();
  const { data: jobs } = useSuspenseQuery(jobsQuery());
  const { membership, canEdit } = useMembership();
  const [adding, setAdding] = useState(false);

  const activeStage = JOB_STAGES.find((s) => s === stage);
  const needle = q.trim().toLowerCase();
  const shown = jobs.filter((job) => {
    if (activeStage && job.workflow_stage !== activeStage) return false;
    if (!needle) return true;
    return [job.file_no, job.client, job.clients?.legal_name, job.clients?.display_name].some(
      (text) => text?.toLowerCase().includes(needle),
    );
  });

  return (
    <>
      <PageHeader
        eyebrow={`${jobs.length} ${jobs.length === 1 ? "job" : "jobs"}`}
        title="Appraisal jobs"
        actions={
          canEdit ? (
            <Button onClick={() => setAdding(true)}>
              <Plus className="size-4" />
              New job
            </Button>
          ) : null
        }
      />

      <div className="mb-4 flex flex-wrap gap-3">
        <Input
          type="search"
          aria-label="Search jobs"
          placeholder="Search by file number or client"
          className="max-w-sm bg-card"
          value={q}
          onChange={(e) =>
            void navigate({
              to: ".",
              search: (prev) => {
                const { q: _q, ...rest } = prev;
                return e.target.value ? { ...rest, q: e.target.value } : rest;
              },
              replace: true,
            })
          }
        />
        <div className="w-52 [&_button]:bg-card">
          <ChoiceSelect
            id="stage-filter"
            value={activeStage ?? ALL_STAGES}
            onChange={(value) =>
              void navigate({
                to: ".",
                search: (prev) => {
                  const { stage: _stage, ...rest } = prev;
                  return value === ALL_STAGES ? rest : { ...rest, stage: value };
                },
                replace: true,
              })
            }
            options={stageOptions}
          />
        </div>
      </div>

      {shown.length === 0 ? (
        <div className="rounded-md border border-dashed border-border p-10 text-center">
          <EmptyNote>
            {jobs.length === 0
              ? "No appraisal jobs yet. Add your first job to get started."
              : "No jobs match those filters."}
          </EmptyNote>
        </div>
      ) : (
        <JobsTable jobs={shown} />
      )}

      {membership && adding ? (
        <JobFormDialog
          open
          onOpenChange={setAdding}
          organizationId={membership.organizationId}
          onSaved={(jobId) => void navigate({ to: "/jobs/$jobId", params: { jobId } })}
        />
      ) : null}
    </>
  );
}
