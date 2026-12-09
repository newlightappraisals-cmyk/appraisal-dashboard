import { useSuspenseQuery } from "@tanstack/react-query";
import { Link, createFileRoute } from "@tanstack/react-router";
import { Plus } from "lucide-react";
import { useState } from "react";
import { z } from "zod";

import { EmptyNote, PageHeader, Pill } from "@/components/app/bits";
import { ClientFormDialog } from "@/components/app/client-form-dialog";
import { RouteError } from "@/components/app/route-states";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useMembership } from "@/hooks/use-membership";
import { clientName, clientsQuery } from "@/lib/appraisal-data";
import { humanize } from "@/lib/format";

export const Route = createFileRoute("/_authenticated/clients/")({
  validateSearch: z.object({ q: z.string().optional() }),
  loader: ({ context }) => context.queryClient.ensureQueryData(clientsQuery()),
  head: () => ({
    meta: [
      { title: "Clients — Appraisal Dashboard" },
      { name: "description", content: "Everyone your appraisal team works for." },
      { property: "og:title", content: "Clients — Appraisal Dashboard" },
      { property: "og:description", content: "Everyone your appraisal team works for." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  errorComponent: RouteError,
  notFoundComponent: () => <EmptyNote>Nothing here.</EmptyNote>,
  component: ClientsPage,
});

function ClientsPage() {
  const { q = "" } = Route.useSearch();
  const navigate = Route.useNavigate();
  const { data: clients } = useSuspenseQuery(clientsQuery());
  const { membership, canEdit } = useMembership();
  const [adding, setAdding] = useState(false);

  const needle = q.trim().toLowerCase();
  const shown = needle
    ? clients.filter((c) =>
        [c.legal_name, c.display_name, c.client_code, c.industry].some((text) =>
          text?.toLowerCase().includes(needle),
        ),
      )
    : clients;

  return (
    <>
      <PageHeader
        eyebrow={`${clients.length} ${clients.length === 1 ? "client" : "clients"}`}
        title="Clients"
        actions={
          canEdit ? (
            <Button onClick={() => setAdding(true)}>
              <Plus className="size-4" />
              New client
            </Button>
          ) : null
        }
      />

      <Input
        type="search"
        aria-label="Search clients"
        placeholder="Search by name, code or industry"
        className="mb-4 max-w-sm bg-card"
        value={q}
        onChange={(e) =>
          void navigate({
            to: ".",
            search: e.target.value ? { q: e.target.value } : {},
            replace: true,
          })
        }
      />

      {shown.length === 0 ? (
        <div className="rounded-md border border-dashed border-border p-10 text-center">
          <EmptyNote>
            {clients.length === 0
              ? "No clients yet. Add your first client to get started."
              : "No clients match that search."}
          </EmptyNote>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-md border border-border bg-card">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Code</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Industry</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {shown.map((client) => (
                <TableRow key={client.id}>
                  <TableCell className="font-medium">
                    <Link
                      to="/clients/$clientId"
                      params={{ clientId: client.id }}
                      className="text-primary underline-offset-4 hover:underline"
                    >
                      {clientName(client)}
                    </Link>
                  </TableCell>
                  <TableCell>{client.client_code ?? "—"}</TableCell>
                  <TableCell>{humanize(client.client_type)}</TableCell>
                  <TableCell>{client.industry ?? "—"}</TableCell>
                  <TableCell>
                    <Pill value={client.status} />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}

      {membership && adding ? (
        <ClientFormDialog
          open
          onOpenChange={setAdding}
          organizationId={membership.organizationId}
          onSaved={(clientId) => void navigate({ to: "/clients/$clientId", params: { clientId } })}
        />
      ) : null}
    </>
  );
}
