import { useSuspenseQuery } from "@tanstack/react-query";
import { Link, createFileRoute } from "@tanstack/react-router";
import { Plus } from "lucide-react";
import { useState } from "react";

import { AddressLookup } from "@/components/app/address-lookup";
import { EmptyNote, PageHeader, Panel } from "@/components/app/bits";
import { JobFormDialog } from "@/components/app/job-form-dialog";
import { JobsTable } from "@/components/app/jobs-table";
import { RouteError } from "@/components/app/route-states";
import { Button } from "@/components/ui/button";
import { useMembership } from "@/hooks/use-membership";
import { jobsQuery } from "@/lib/appraisal-data";
import { isInProgress, isOutstanding, isOverdue, sortByDue } from "@/lib/job-rules";

export const Route = createFileRoute("/_authenticated/home")({
  loader: ({ context }) => context.queryClient.ensureQueryData(jobsQuery()),
  head: () => ({
    meta: [
      { title: "Home — Appraisal Dashboard" },
      { name: "description", content: "Outstanding appraisal jobs and property lookup." },
      { property: "og:title", content: "Home — Appraisal Dashboard" },
      { property: "og:description", content: "Outstanding appraisal jobs and property lookup." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  errorComponent: RouteError,
  notFoundComponent: () => <EmptyNote>Nothing here.</EmptyNote>,
  component: HomePage,
});

function Stat({ label, value, alert }: { label: string; value: number; alert?: boolean }) {
  return (
    <div className="rounded-md border border-border bg-card px-5 py-4">
      <div className="text-xs font-medium tracking-widest text-muted-foreground uppercase">
        {label}
      </div>
      <div className={`mt-1 font-display text-3xl ${alert && value > 0 ? "text-destructive" : ""}`}>
        {value}
      </div>
    </div>
  );
}

function HomePage() {
  const navigate = Route.useNavigate();
  const { data: jobs } = useSuspenseQuery(jobsQuery());
  const { membership, canEdit } = useMembership();
  const [adding, setAdding] = useState(false);

  const now = new Date();
  const outstanding = sortByDue(jobs.filter(isOutstanding));
  const working = outstanding.filter(isInProgress);
  const waiting = outstanding.filter((job) => !isInProgress(job));
  const overdue = outstanding.filter((job) => isOverdue(job, now));

  return (
    <>
      <PageHeader
        eyebrow={membership?.organizationName}
        title="Home"
        actions={
          canEdit ? (
            <Button onClick={() => setAdding(true)}>
              <Plus className="size-4" />
              New job
            </Button>
          ) : null
        }
      />

      <section className="mb-6 rounded-md border border-border bg-secondary/40 p-5">
        <h2 className="mb-1 font-display text-xl">Look up a property</h2>
        <p className="mb-3 text-sm text-muted-foreground">
          See whether we've appraised it before and the sales on record around it.
        </p>
        <AddressLookup onLookup={(q) => void navigate({ to: "/properties", search: { q } })} />
      </section>

      <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <Stat label="Outstanding" value={outstanding.length} />
        <Stat label="Being worked on" value={working.length} />
        <Stat label="Not started / on hold" value={waiting.length} />
        <Stat label="Overdue" value={overdue.length} alert />
      </div>

      <div className="grid gap-6">
        <Panel title="What we're working on">
          {working.length === 0 ? (
            <EmptyNote>No jobs are in progress right now.</EmptyNote>
          ) : (
            <JobsTable jobs={working} />
          )}
        </Panel>
        <Panel title="Waiting to start or on hold">
          {waiting.length === 0 ? (
            <EmptyNote>Nothing is waiting.</EmptyNote>
          ) : (
            <JobsTable jobs={waiting} />
          )}
        </Panel>
      </div>

      <p className="mt-4 text-sm text-muted-foreground">
        Finished jobs are on the{" "}
        <Link to="/jobs" className="text-primary underline-offset-4 hover:underline">
          full jobs list
        </Link>
        .
      </p>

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
