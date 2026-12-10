import { useSuspenseQuery } from "@tanstack/react-query";
import { Link, createFileRoute } from "@tanstack/react-router";

import { Detail, PageHeader, Panel } from "@/components/app/bits";
import { RecordNotFound, RouteError } from "@/components/app/route-states";
import { saleQuery } from "@/lib/appraisal-data";
import { formatDate, formatMoney, humanize } from "@/lib/format";

export const Route = createFileRoute("/_authenticated/sales/$saleId")({
  loader: ({ context, params }) => context.queryClient.ensureQueryData(saleQuery(params.saleId)),
  head: () => ({
    meta: [
      { title: "Sale details — Appraisal Dashboard" },
      { name: "description", content: "Details of a recorded sale or lease." },
      { property: "og:title", content: "Sale details — Appraisal Dashboard" },
      { property: "og:description", content: "Details of a recorded sale or lease." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  errorComponent: RouteError,
  notFoundComponent: () => <RecordNotFound what="Sale" to="/properties" />,
  component: SalePage,
});

const money = (value: number | null) => (value === null ? null : formatMoney(value, "CAD"));
const sqft = (value: number | null) =>
  value === null ? null : `${value.toLocaleString("en-CA")} sq ft`;

function SalePage() {
  const { saleId } = Route.useParams();
  const { data: sale } = useSuspenseQuery(saleQuery(saleId));
  const lot = sale.strata_lots;
  const complex = lot.complexes;
  const address = lot.civic_address ?? complex.address ?? "Address not recorded";

  return (
    <>
      <PageHeader
        eyebrow={
          <Link to="/properties" search={{ q: address }} className="hover:text-foreground">
            ← Property lookup
          </Link>
        }
        title={`${lot.unit_no ? `Unit ${lot.unit_no}, ` : ""}${address}`}
      />
      <div className="grid gap-6 lg:grid-cols-2">
        <Panel title="Transaction">
          <dl className="grid grid-cols-2 gap-4">
            <Detail label="Type">{humanize(sale.txn_type)}</Detail>
            <Detail label="Price">{money(sale.price)}</Detail>
            <Detail label="Price per sq ft">{money(sale.price_psf)}</Detail>
            <Detail label="Area at sale">{sqft(sale.area_sf_at_sale)}</Detail>
            <Detail label="List price">{money(sale.list_price)}</Detail>
            <Detail label="Days on market">{sale.days_on_market}</Detail>
            <Detail label="Listed">{sale.list_date ? formatDate(sale.list_date) : null}</Detail>
            <Detail label="Contract">
              {sale.contract_date ? formatDate(sale.contract_date) : null}
            </Detail>
            <Detail label="Completed">
              {sale.completion_date ? formatDate(sale.completion_date) : null}
            </Detail>
            <Detail label="Arm's length">
              {sale.arms_length
                ? "Yes"
                : `No${sale.non_arms_length_reason ? ` — ${sale.non_arms_length_reason}` : ""}`}
            </Detail>
          </dl>
        </Panel>
        <Panel title="Parties and terms">
          <dl className="grid grid-cols-2 gap-4">
            <Detail label="Vendor">{sale.vendor}</Detail>
            <Detail label="Purchaser">{sale.purchaser}</Detail>
            <Detail label="Purchaser type">
              {sale.purchaser_type ? humanize(sale.purchaser_type) : null}
            </Detail>
            <Detail label="Tenancy at sale">{sale.tenancy_at_sale}</Detail>
            <Detail label="In-place rent per sq ft">{money(sale.in_place_rent_psf)}</Detail>
            <Detail label="Financing">{sale.financing}</Detail>
            <Detail label="Conditions">{sale.conditions}</Detail>
            <Detail label="Motivation">{sale.motivation}</Detail>
            <Detail label="Source reference">{sale.source_ref}</Detail>
          </dl>
        </Panel>
        <Panel title="Property" className="lg:col-span-2">
          <dl className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            <Detail label="Complex">{complex.name}</Detail>
            <Detail label="Municipality">{complex.municipality}</Detail>
            <Detail label="Strata plan">{complex.strata_plan}</Detail>
            <Detail label="Zoning">{complex.zoning}</Detail>
            <Detail label="Strata lot">{lot.strata_lot_no}</Detail>
            <Detail label="Total area">{sqft(lot.total_area_sf)}</Detail>
            <Detail label="Warehouse">{sqft(lot.warehouse_sf)}</Detail>
            <Detail label="Office">{sqft(lot.office_sf)}</Detail>
            <Detail label="Mezzanine">{sqft(lot.mezz_sf)}</Detail>
            <Detail label="Clear height">
              {lot.clear_height_ft === null ? null : `${lot.clear_height_ft} ft`}
            </Detail>
            <Detail label="Grade doors">{lot.grade_doors}</Detail>
            <Detail label="Dock doors">{lot.dock_doors}</Detail>
          </dl>
        </Panel>
      </div>
    </>
  );
}
