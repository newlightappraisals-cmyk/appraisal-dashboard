import { queryOptions } from "@tanstack/react-query";
import { notFound } from "@tanstack/react-router";

import { supabase } from "@/integrations/supabase/client";

// Allowed values mirror the check constraints on the existing tables.
export const CLIENT_TYPES = [
  "person",
  "company",
  "government",
  "financial_institution",
  "law_firm",
  "other",
] as const;
export const CLIENT_STATUSES = ["prospect", "active", "inactive", "archived"] as const;
export const JOB_STAGES = [
  "received",
  "triage",
  "accepted",
  "scheduled",
  "inspection_complete",
  "analysis",
  "review",
  "report_draft",
  "delivered",
  "invoiced",
  "closed",
  "on_hold",
  "cancelled",
] as const;
export const JOB_STATUSES = ["open", "draft", "delivered", "closed"] as const;
export const JOB_PRIORITIES = ["low", "normal", "high", "urgent"] as const;

const JOB_LIST_COLUMNS =
  "id, file_no, client, client_id, workflow_stage, status, priority, due_at, received_at, clients!assignments_org_client_fk(id, legal_name, display_name)";

export function clientName(client: { legal_name: string; display_name: string | null }): string {
  return client.display_name?.trim() || client.legal_name;
}

/** The signed-in person's active organization membership, or null when they have none. */
export const membershipQuery = (userId: string) =>
  queryOptions({
    queryKey: ["membership", userId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("organization_members")
        .select("organization_id, role, organizations(name)")
        .eq("user_id", userId)
        .eq("is_active", true)
        .order("created_at")
        .limit(1);
      if (error) throw new Error(error.message);
      const row = data[0];
      if (!row) return null;
      return {
        organizationId: row.organization_id,
        role: row.role,
        organizationName: row.organizations?.name ?? "Your organization",
      };
    },
  });

export const clientsQuery = () =>
  queryOptions({
    queryKey: ["clients"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("clients")
        .select("id, legal_name, display_name, client_code, client_type, status, industry")
        .order("legal_name");
      if (error) throw new Error(error.message);
      return data;
    },
  });

export const clientQuery = (clientId: string) =>
  queryOptions({
    queryKey: ["clients", clientId],
    retry: false,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("clients")
        .select("*")
        .eq("id", clientId)
        .maybeSingle();
      // 22P02: the id in the address is not a valid id at all.
      if (error && error.code !== "22P02") throw new Error(error.message);
      if (!data) throw notFound();
      return data;
    },
  });

export const clientContactsQuery = (clientId: string) =>
  queryOptions({
    queryKey: ["clients", clientId, "contacts"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("client_contacts")
        .select(
          "id, relationship_role, is_primary, contacts!client_contacts_organization_id_contact_id_fkey(id, name, role, firm, phone, email)",
        )
        .eq("client_id", clientId)
        .order("is_primary", { ascending: false });
      if (error && error.code !== "22P02") throw new Error(error.message);
      return data ?? [];
    },
  });

export const clientJobsQuery = (clientId: string) =>
  queryOptions({
    queryKey: ["jobs", "by-client", clientId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("assignments")
        .select(JOB_LIST_COLUMNS)
        .eq("client_id", clientId)
        .order("received_at", { ascending: false });
      if (error && error.code !== "22P02") throw new Error(error.message);
      return data ?? [];
    },
  });

export const jobsQuery = () =>
  queryOptions({
    queryKey: ["jobs"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("assignments")
        .select(JOB_LIST_COLUMNS)
        .order("received_at", { ascending: false });
      if (error) throw new Error(error.message);
      return data;
    },
  });

export const jobQuery = (jobId: string) =>
  queryOptions({
    queryKey: ["jobs", jobId],
    retry: false,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("assignments")
        .select(
          `*,
          clients!assignments_org_client_fk(id, legal_name, display_name),
          requester:contacts!assignments_org_requester_fk(id, name, phone, email),
          billing:contacts!assignments_org_billing_contact_fk(id, name, phone, email),
          strata_lots!assignments_subject_lot_id_fkey(id, unit_no, civic_address, strata_lot_no)`,
        )
        .eq("id", jobId)
        .maybeSingle();
      if (error && error.code !== "22P02") throw new Error(error.message);
      if (!data) throw notFound();
      return data;
    },
  });

export const jobFeesQuery = (jobId: string) =>
  queryOptions({
    queryKey: ["jobs", jobId, "fees"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("assignment_fees")
        .select("id, fee_type, description, amount, currency, fee_status, effective_at")
        .eq("assignment_id", jobId)
        .order("effective_at", { ascending: false });
      if (error && error.code !== "22P02") throw new Error(error.message);
      return data ?? [];
    },
  });

export const jobEventsQuery = (jobId: string) =>
  queryOptions({
    queryKey: ["jobs", jobId, "events"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("assignment_events")
        .select("id, event_type, from_stage, to_stage, note, occurred_at")
        .eq("assignment_id", jobId)
        .order("occurred_at", { ascending: false })
        .limit(50);
      if (error && error.code !== "22P02") throw new Error(error.message);
      return data ?? [];
    },
  });

/** Properties whose address contains the given text, with every unit, sale and past job in their complex. */
export const propertySearchQuery = (address: string) =>
  queryOptions({
    queryKey: ["properties", "search", address],
    queryFn: async () => {
      if (address === "") return { complexes: [], matchedLotIds: [] };
      const pattern = `%${address.replace(/[%_\\]/g, "\\$&")}%`;
      const [lotHits, complexHits] = await Promise.all([
        supabase
          .from("strata_lots")
          .select("id, complex_id")
          .ilike("civic_address", pattern)
          .limit(50),
        supabase.from("complexes").select("id").ilike("address", pattern).limit(20),
      ]);
      if (lotHits.error) throw new Error(lotHits.error.message);
      if (complexHits.error) throw new Error(complexHits.error.message);
      const complexIds = [
        ...new Set([
          ...lotHits.data.map((l) => l.complex_id),
          ...complexHits.data.map((c) => c.id),
        ]),
      ];
      if (complexIds.length === 0) return { complexes: [], matchedLotIds: [] };
      const { data, error } = await supabase
        .from("complexes")
        .select(
          `id, name, address, municipality, strata_plan, zoning,
          strata_lots!strata_lots_complex_id_fkey(id, unit_no, civic_address, strata_lot_no, total_area_sf,
            transactions!transactions_strata_lot_id_fkey(id, txn_type, completion_date, price, price_psf, area_sf_at_sale),
            assignments!assignments_subject_lot_id_fkey(id, file_no, workflow_stage, effective_date))`,
        )
        .in("id", complexIds)
        .order("address");
      if (error) throw new Error(error.message);
      return { complexes: data, matchedLotIds: lotHits.data.map((l) => l.id) };
    },
  });

export const saleQuery = (saleId: string) =>
  queryOptions({
    queryKey: ["sales", saleId],
    retry: false,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("transactions")
        .select(
          `*,
          strata_lots!transactions_strata_lot_id_fkey(id, unit_no, civic_address, strata_lot_no, total_area_sf, clear_height_ft, grade_doors, dock_doors, office_sf, warehouse_sf, mezz_sf,
            complexes!strata_lots_complex_id_fkey(id, name, address, municipality, strata_plan, zoning))`,
        )
        .eq("id", saleId)
        .maybeSingle();
      if (error && error.code !== "22P02") throw new Error(error.message);
      if (!data) throw notFound();
      return data;
    },
  });
