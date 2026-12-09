import { useSuspenseQuery } from "@tanstack/react-query";
import { Link, createFileRoute } from "@tanstack/react-router";
import { Pencil, Plus } from "lucide-react";
import { useState } from "react";

import { Detail, EmptyNote, PageHeader, Panel, Pill } from "@/components/app/bits";
import { ClientFormDialog } from "@/components/app/client-form-dialog";
import { JobFormDialog } from "@/components/app/job-form-dialog";
import { JobsTable } from "@/components/app/jobs-table";
import { RecordNotFound, RouteError } from "@/components/app/route-states";
import { Button } from "@/components/ui/button";
import { useMembership } from "@/hooks/use-membership";
import {
  clientContactsQuery,
  clientJobsQuery,
  clientName,
  clientQuery,
} from "@/lib/appraisal-data";
import { formatDate, humanize } from "@/lib/format";

export const Route = createFileRoute("/_authenticated/clients/$clientId")({
  loader: async ({ context, params }) => {
    const [client] = await Promise.all([
      context.queryClient.ensureQueryData(clientQuery(params.clientId)),
      context.queryClient.ensureQueryData(clientContactsQuery(params.clientId)),
      context.queryClient.ensureQueryData(clientJobsQuery(params.clientId)),
    ]);
    return { name: clientName(client) };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.name ?? "Client"} — Appraisal Dashboard` },
      { name: "description", content: "Client details, contacts and appraisal jobs." },
      { property: "og:title", content: "Client — Appraisal Dashboard" },
      { property: "og:description", content: "Client details, contacts and appraisal jobs." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  errorComponent: RouteError,
  notFoundComponent: () => <RecordNotFound what="Client" to="/clients" />,
  component: ClientDetailPage,
});

function ClientDetailPage() {
  const { clientId } = Route.useParams();
  const navigate = Route.useNavigate();
  const { data: client } = useSuspenseQuery(clientQuery(clientId));
  const { data: contacts } = useSuspenseQuery(clientContactsQuery(clientId));
  const { data: jobs } = useSuspenseQuery(clientJobsQuery(clientId));
  const { membership, canEdit } = useMembership();
  const [editing, setEditing] = useState(false);
  const [addingJob, setAddingJob] = useState(false);

  return (
    <>
      <PageHeader
        eyebrow={
          <Link to="/clients" className="hover:text-foreground">
            ← Clients
          </Link>
        }
        title={clientName(client)}
        actions={
          canEdit ? (
            <Button variant="outline" onClick={() => setEditing(true)}>
              <Pencil className="size-4" />
              Edit
            </Button>
          ) : null
        }
      />

      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <Panel title="Details">
          <dl className="grid gap-x-6 gap-y-4 sm:grid-cols-2">
            <Detail label="Legal name">{client.legal_name}</Detail>
            <Detail label="Display name">{client.display_name}</Detail>
            <Detail label="Client code">{client.client_code}</Detail>
            <Detail label="Status">
              <Pill value={client.status} />
            </Detail>
            <Detail label="Type">{humanize(client.client_type)}</Detail>
            <Detail label="Industry">{client.industry}</Detail>
            <Detail label="Preferred contact method">{client.preferred_contact_method}</Detail>
            <Detail label="Client since">{formatDate(client.created_at)}</Detail>
            <div className="sm:col-span-2">
              <Detail label="Notes">{client.notes}</Detail>
            </div>
          </dl>
        </Panel>

        <Panel title="Contacts">
          {contacts.length === 0 ? (
            <EmptyNote>No contacts are linked to this client.</EmptyNote>
          ) : (
            <ul className="divide-y divide-border">
              {contacts.map((link) => (
                <li key={link.id} className="py-3 first:pt-0 last:pb-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-medium">{link.contacts.name}</span>
                    <Pill value={link.relationship_role} />
                  </div>
                  <div className="mt-1 text-sm text-muted-foreground">
                    {[link.contacts.role, link.contacts.firm].filter(Boolean).join(" · ")}
                  </div>
                  <div className="mt-1 flex flex-wrap gap-x-4 text-sm">
                    {link.contacts.email ? (
                      <a
                        className="text-primary hover:underline"
                        href={`mailto:${link.contacts.email}`}
                      >
                        {link.contacts.email}
                      </a>
                    ) : null}
                    {link.contacts.phone ? (
                      <a
                        className="text-primary hover:underline"
                        href={`tel:${link.contacts.phone}`}
                      >
                        {link.contacts.phone}
                      </a>
                    ) : null}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </Panel>
      </div>

      <div className="mt-8 mb-3 flex items-center justify-between gap-4">
        <h2 className="font-display text-xl">Appraisal jobs</h2>
        {canEdit ? (
          <Button size="sm" variant="outline" onClick={() => setAddingJob(true)}>
            <Plus className="size-4" />
            New job
          </Button>
        ) : null}
      </div>
      {jobs.length === 0 ? (
        <div className="rounded-md border border-dashed border-border p-8 text-center">
          <EmptyNote>No appraisal jobs for this client yet.</EmptyNote>
        </div>
      ) : (
        <JobsTable jobs={jobs} showClient={false} />
      )}

      {membership && editing ? (
        <ClientFormDialog
          open
          onOpenChange={setEditing}
          organizationId={membership.organizationId}
          client={client}
        />
      ) : null}
      {membership && addingJob ? (
        <JobFormDialog
          open
          onOpenChange={setAddingJob}
          organizationId={membership.organizationId}
          defaultClientId={client.id}
          onSaved={(jobId) => void navigate({ to: "/jobs/$jobId", params: { jobId } })}
        />
      ) : null}
    </>
  );
}
