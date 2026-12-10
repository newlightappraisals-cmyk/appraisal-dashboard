import { useSuspenseQuery } from "@tanstack/react-query";
import { Link, createFileRoute } from "@tanstack/react-router";
import { Pencil } from "lucide-react";
import { useState } from "react";

import { Detail, EmptyNote, PageHeader, Panel, Pill } from "@/components/app/bits";
import { JobFormDialog } from "@/components/app/job-form-dialog";
import { RecordNotFound, RouteError } from "@/components/app/route-states";
import { Button } from "@/components/ui/button";
import { useMembership } from "@/hooks/use-membership";
import { clientName, jobEventsQuery, jobFeesQuery, jobQuery } from "@/lib/appraisal-data";
import { formatDate, formatDateTime, formatMoney, humanize } from "@/lib/format";

export const Route = createFileRoute("/_authenticated/jobs/$jobId")({
  loader: async ({ context, params }) => {
    const [job] = await Promise.all([
      context.queryClient.ensureQueryData(jobQuery(params.jobId)),
      context.queryClient.ensureQueryData(jobFeesQuery(params.jobId)),
      context.queryClient.ensureQueryData(jobEventsQuery(params.jobId)),
    ]);
    return { fileNo: job.file_no };
  },
  head: ({ loaderData }) => ({
    meta: [
      {
        title: `${loaderData ? `File ${loaderData.fileNo}` : "Appraisal job"} — Appraisal Dashboard`,
      },
      { name: "description", content: "Appraisal job details, fees and activity." },
      { property: "og:title", content: "Appraisal job — Appraisal Dashboard" },
      { property: "og:description", content: "Appraisal job details, fees and activity." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  errorComponent: RouteError,
  notFoundComponent: () => <RecordNotFound what="Appraisal job" to="/jobs" />,
  component: JobDetailPage,
});

function contactLine(
  contact: { name: string; phone: string | null; email: string | null } | null,
): string | null {
  if (!contact) return null;
  return [contact.name, contact.email, contact.phone].filter(Boolean).join(" · ");
}

function JobDetailPage() {
  const { jobId } = Route.useParams();
  const { data: job } = useSuspenseQuery(jobQuery(jobId));
  const { data: fees } = useSuspenseQuery(jobFeesQuery(jobId));
  const { data: events } = useSuspenseQuery(jobEventsQuery(jobId));
  const { membership, canEdit } = useMembership();
  const [editing, setEditing] = useState(false);

  const lot = job.strata_lots;
  const property = lot
    ? [
        lot.unit_no ? `Unit ${lot.unit_no}` : null,
        lot.civic_address,
        `Strata lot ${lot.strata_lot_no}`,
      ]
        .filter(Boolean)
        .join(" · ")
    : null;

  return (
    <>
      <PageHeader
        eyebrow={
          <Link to="/jobs" className="hover:text-foreground">
            ← Appraisal jobs
          </Link>
        }
        title={`File ${job.file_no}`}
        actions={
          <>
            <Pill value={job.workflow_stage} />
            {canEdit ? (
              <Button variant="outline" onClick={() => setEditing(true)}>
                <Pencil className="size-4" />
                Edit
              </Button>
            ) : null}
          </>
        }
      />

      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <div className="grid content-start gap-6">
          <Panel title="Assignment">
            <dl className="grid gap-x-6 gap-y-4 sm:grid-cols-2">
              <Detail label="Client">
                {job.clients ? (
                  <Link
                    to="/clients/$clientId"
                    params={{ clientId: job.clients.id }}
                    className="text-primary underline-offset-4 hover:underline"
                  >
                    {clientName(job.clients)}
                  </Link>
                ) : (
                  job.client
                )}
              </Detail>
              <Detail label="Subject property">{property}</Detail>
              <Detail label="Requested by">{contactLine(job.requester)}</Detail>
              <Detail label="Billing contact">{contactLine(job.billing)}</Detail>
              <Detail label="Purpose">{job.purpose}</Detail>
              <Detail label="Property rights">{job.property_rights}</Detail>
              <Detail label="Intended use">{job.intended_use}</Detail>
              <Detail label="Intended users">{job.intended_users}</Detail>
              <div className="sm:col-span-2">
                <Detail label="Scope of work">{job.scope_of_work}</Detail>
              </div>
            </dl>
          </Panel>

          <Panel title="Fees">
            {fees.length === 0 ? (
              <EmptyNote>No fees recorded for this job.</EmptyNote>
            ) : (
              <ul className="divide-y divide-border">
                {fees.map((fee) => (
                  <li
                    key={fee.id}
                    className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 py-3 first:pt-0 last:pb-0"
                  >
                    <div className="min-w-0">
                      <div className="text-sm font-medium">{humanize(fee.fee_type)}</div>
                      <div className="truncate text-sm text-muted-foreground">
                        {[fee.description, formatDate(fee.effective_at)]
                          .filter(Boolean)
                          .join(" · ")}
                      </div>
                    </div>
                    <div className="flex shrink-0 items-center gap-3">
                      <Pill value={fee.fee_status} />
                      <span className="text-sm font-medium tabular-nums">
                        {formatMoney(fee.amount, fee.currency)}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </Panel>
        </div>

        <div className="grid content-start gap-6">
          <Panel title="Status & dates">
            <dl className="grid grid-cols-2 gap-x-6 gap-y-4">
              <Detail label="Stage">
                <Pill value={job.workflow_stage} />
              </Detail>
              <Detail label="Priority">
                <Pill value={job.priority} />
              </Detail>
              <Detail label="File status">
                <Pill value={job.status} />
              </Detail>
              <Detail label="Effective date">{formatDate(job.effective_date)}</Detail>
              <Detail label="Received">{formatDate(job.received_at)}</Detail>
              <Detail label="Due">{formatDate(job.due_at)}</Detail>
              <Detail label="Inspection">{formatDateTime(job.inspection_at)}</Detail>
              <Detail label="Delivered">{formatDate(job.delivered_at)}</Detail>
            </dl>
          </Panel>

          <Panel title="Activity">
            {events.length === 0 ? (
              <EmptyNote>No activity recorded yet.</EmptyNote>
            ) : (
              <ol className="grid gap-4">
                {events.map((event) => (
                  <li key={event.id} className="border-l-2 border-border pl-3">
                    <div className="text-sm font-medium">
                      {humanize(event.event_type)}
                      {event.to_stage
                        ? `: ${event.from_stage ? `${humanize(event.from_stage)} → ` : ""}${humanize(event.to_stage)}`
                        : ""}
                    </div>
                    {event.note ? <div className="text-sm">{event.note}</div> : null}
                    <div className="text-xs text-muted-foreground">
                      {formatDateTime(event.occurred_at)}
                    </div>
                  </li>
                ))}
              </ol>
            )}
          </Panel>
        </div>
      </div>

      {membership && editing ? (
        <JobFormDialog
          open
          onOpenChange={setEditing}
          organizationId={membership.organizationId}
          job={job}
        />
      ) : null}
    </>
  );
}
