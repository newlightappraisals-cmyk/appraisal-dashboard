import { useSuspenseQuery } from "@tanstack/react-query";
import { Link, createFileRoute } from "@tanstack/react-router";
import { Plus } from "lucide-react";
import { useState } from "react";
import { z } from "zod";

import { AddressLookup } from "@/components/app/address-lookup";
import { EmptyNote, PageHeader, Panel, Pill } from "@/components/app/bits";
import { JobFormDialog } from "@/components/app/job-form-dialog";
import { RouteError } from "@/components/app/route-states";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useMembership } from "@/hooks/use-membership";
import { propertySearchQuery } from "@/lib/appraisal-data";
import { formatDate, formatMoney, humanize } from "@/lib/format";
import { addressSearchTerm } from "@/lib/job-rules";

export const Route = createFileRoute("/_authenticated/properties")({
  validateSearch: z.object({ q: z.string().optional() }),
  loaderDeps: ({ search }) => ({ q: search.q }),
  loader: ({ context, deps }) =>
    context.queryClient.ensureQueryData(propertySearchQuery(addressSearchTerm(deps.q ?? ""))),
  head: () => ({
    meta: [
      { title: "Property lookup — Appraisal Dashboard" },
      { name: "description", content: "Look up a property, its past appraisals and nearby sales." },
      { property: "og:title", content: "Property lookup — Appraisal Dashboard" },
      {
        property: "og:description",
        content: "Look up a property, its past appraisals and nearby sales.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  errorComponent: RouteError,
  notFoundComponent: () => <EmptyNote>Nothing here.</EmptyNote>,
  component: PropertiesPage,
});

function unitLabel(lot: {
  unit_no: string | null;
  strata_lot_no: number;
  civic_address: string | null;
}) {
  return [
    lot.unit_no ? `Unit ${lot.unit_no}` : `Strata lot ${lot.strata_lot_no}`,
    lot.civic_address,
  ]
    .filter(Boolean)
    .join(" · ");
}

function PropertiesPage() {
  const { q = "" } = Route.useSearch();
  const navigate = Route.useNavigate();
  const term = addressSearchTerm(q);
  const { data } = useSuspenseQuery(propertySearchQuery(term));
  const { membership, canEdit } = useMembership();
  const [startFor, setStartFor] = useState<string | "new" | null>(null);
  const matched = new Set(data.matchedLotIds);

  return (
    <>
      <PageHeader eyebrow="Our records" title="Property lookup" />
      <div className="mb-6">
        <AddressLookup
          key={q}
          initial={q}
          onLookup={(next) => void navigate({ to: ".", search: { q: next } })}
        />
      </div>

      {term === "" ? (
        <EmptyNote>
          Type an address above to search the properties, sales and jobs on record.
        </EmptyNote>
      ) : data.complexes.length === 0 ? (
        <div className="rounded-md border border-dashed border-border p-10 text-center">
          <h2 className="font-display text-xl">We have no record of "{term}"</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            No property, sale or past appraisal on file matches that address.
          </p>
          {canEdit ? (
            <Button className="mt-5" onClick={() => setStartFor("new")}>
              <Plus className="size-4" />
              Start a new job
            </Button>
          ) : null}
        </div>
      ) : (
        <div className="grid gap-6">
          {data.complexes.map((complex) => {
            const lots = complex.strata_lots;
            // A match on the complex's own address means every unit in it is a match.
            const direct = lots.filter((lot) => matched.has(lot.id));
            const subjects = direct.length > 0 ? direct : lots;
            const subjectIds = new Set(subjects.map((lot) => lot.id));
            const otherSales = lots
              .filter((lot) => !subjectIds.has(lot.id))
              .flatMap((lot) => lot.transactions.map((sale) => ({ sale, lot })));
            return (
              <Panel
                key={complex.id}
                title={[complex.name, complex.address, complex.municipality, complex.strata_plan]
                  .filter(Boolean)
                  .join(" · ")}
              >
                <div className="grid gap-5">
                  {subjects.length === 0 ? (
                    <EmptyNote>No units are recorded for this complex yet.</EmptyNote>
                  ) : null}
                  {subjects.map((lot) => (
                    <div key={lot.id} className="rounded-md border border-border p-4">
                      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
                        <div className="min-w-0">
                          <h3 className="truncate font-medium">{unitLabel(lot)}</h3>
                          <p className="text-sm text-muted-foreground">
                            {lot.total_area_sf
                              ? `${lot.total_area_sf.toLocaleString("en-CA")} sq ft`
                              : "Area not recorded"}
                          </p>
                        </div>
                        {canEdit ? (
                          <Button size="sm" onClick={() => setStartFor(lot.id)}>
                            <Plus className="size-4" />
                            Start job
                          </Button>
                        ) : null}
                      </div>

                      <h4 className="mt-4 mb-1 text-xs font-semibold tracking-widest text-muted-foreground uppercase">
                        Our past appraisals
                      </h4>
                      {lot.assignments.length === 0 ? (
                        <EmptyNote>We have not appraised this property before.</EmptyNote>
                      ) : (
                        <ul className="grid gap-1 text-sm">
                          {lot.assignments.map((job) => (
                            <li key={job.id} className="flex flex-wrap items-center gap-2">
                              <Link
                                to="/jobs/$jobId"
                                params={{ jobId: job.id }}
                                className="font-medium text-primary underline-offset-4 hover:underline"
                              >
                                File {job.file_no}
                              </Link>
                              <Pill value={job.workflow_stage} />
                              <span className="text-muted-foreground">
                                {job.effective_date
                                  ? `Effective ${formatDate(job.effective_date)}`
                                  : ""}
                              </span>
                            </li>
                          ))}
                        </ul>
                      )}

                      <h4 className="mt-4 mb-1 text-xs font-semibold tracking-widest text-muted-foreground uppercase">
                        Sales and leases of this property
                      </h4>
                      {lot.transactions.length === 0 ? (
                        <EmptyNote>None on record.</EmptyNote>
                      ) : (
                        <SalesTable rows={lot.transactions.map((sale) => ({ sale, lot }))} />
                      )}
                    </div>
                  ))}

                  {direct.length > 0 ? (
                    <div>
                      <h3 className="mb-2 text-xs font-semibold tracking-widest text-muted-foreground uppercase">
                        Other sales in the same complex
                      </h3>
                      {otherSales.length === 0 ? (
                        <EmptyNote>None on record.</EmptyNote>
                      ) : (
                        <SalesTable rows={otherSales} showUnit />
                      )}
                    </div>
                  ) : null}
                </div>
              </Panel>
            );
          })}
        </div>
      )}

      {membership && startFor ? (
        <JobFormDialog
          open
          onOpenChange={(open) => {
            if (!open) setStartFor(null);
          }}
          organizationId={membership.organizationId}
          {...(startFor === "new" ? {} : { subjectLotId: startFor })}
          onSaved={(jobId) => void navigate({ to: "/jobs/$jobId", params: { jobId } })}
        />
      ) : null}
    </>
  );
}

type SaleRow = {
  sale: {
    id: string;
    txn_type: string;
    completion_date: string | null;
    price: number | null;
    price_psf: number | null;
    area_sf_at_sale: number | null;
  };
  lot: { unit_no: string | null; strata_lot_no: number; civic_address: string | null };
};

function SalesTable({ rows, showUnit = false }: { rows: SaleRow[]; showUnit?: boolean }) {
  const sorted = [...rows].sort((a, b) =>
    (b.sale.completion_date ?? "").localeCompare(a.sale.completion_date ?? ""),
  );
  return (
    <div className="overflow-x-auto rounded-md border border-border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Completed</TableHead>
            {showUnit ? <TableHead>Unit</TableHead> : null}
            <TableHead>Type</TableHead>
            <TableHead className="text-right">Price</TableHead>
            <TableHead className="text-right">Per sq ft</TableHead>
            <TableHead />
          </TableRow>
        </TableHeader>
        <TableBody>
          {sorted.map(({ sale, lot }) => (
            <TableRow key={sale.id}>
              <TableCell className="whitespace-nowrap">
                {formatDate(sale.completion_date)}
              </TableCell>
              {showUnit ? <TableCell>{unitLabel(lot)}</TableCell> : null}
              <TableCell>{humanize(sale.txn_type)}</TableCell>
              <TableCell className="text-right whitespace-nowrap">
                {sale.price === null ? "—" : formatMoney(sale.price, "CAD")}
              </TableCell>
              <TableCell className="text-right whitespace-nowrap">
                {sale.price_psf === null ? "—" : formatMoney(sale.price_psf, "CAD")}
              </TableCell>
              <TableCell className="text-right">
                <Link
                  to="/sales/$saleId"
                  params={{ saleId: sale.id }}
                  className="text-primary underline-offset-4 hover:underline"
                >
                  Details
                </Link>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
