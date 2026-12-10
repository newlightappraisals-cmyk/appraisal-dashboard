import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";

import { ChoiceSelect, Field, choices } from "@/components/app/bits";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { supabase } from "@/integrations/supabase/client";
import type { Tables } from "@/integrations/supabase/types";
import {
  JOB_PRIORITIES,
  JOB_STAGES,
  JOB_STATUSES,
  clientName,
  clientsQuery,
} from "@/lib/appraisal-data";
import {
  blankToNull,
  fromDateInput,
  fromDateTimeInput,
  toDateInput,
  toDateTimeInput,
} from "@/lib/format";

type Job = Tables<"assignments">;
const NO_CLIENT = "none";

export function JobFormDialog({
  open,
  onOpenChange,
  organizationId,
  job,
  defaultClientId,
  subjectLotId,
  onSaved,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  organizationId: string;
  job?: Job;
  defaultClientId?: string;
  /** Property a new job is about. */
  subjectLotId?: string;
  onSaved?: (jobId: string) => void;
}) {
  const queryClient = useQueryClient();
  const clients = useQuery({ ...clientsQuery(), enabled: open });
  const [form, setForm] = useState({
    file_no: job?.file_no ?? "",
    client_id: job?.client_id ?? defaultClientId ?? NO_CLIENT,
    workflow_stage: job?.workflow_stage ?? "received",
    status: job?.status ?? "open",
    priority: job?.priority ?? "normal",
    due_at: toDateInput(job?.due_at),
    inspection_at: toDateTimeInput(job?.inspection_at),
    effective_date: job?.effective_date ?? "",
    purpose: job?.purpose ?? "",
    intended_use: job?.intended_use ?? "",
    intended_users: job?.intended_users ?? "",
    property_rights: job?.property_rights ?? "",
    scope_of_work: job?.scope_of_work ?? "",
  });
  const set = (key: keyof typeof form) => (value: string) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  const clientOptions = [
    { value: NO_CLIENT, label: "No client yet" },
    ...(clients.data ?? []).map((c) => ({ value: c.id, label: clientName(c) })),
  ];

  const save = useMutation({
    mutationFn: async () => {
      const values = {
        file_no: form.file_no.trim(),
        client_id: form.client_id === NO_CLIENT ? null : form.client_id,
        workflow_stage: form.workflow_stage,
        status: form.status,
        priority: form.priority,
        due_at: fromDateInput(form.due_at),
        inspection_at: fromDateTimeInput(form.inspection_at),
        effective_date: form.effective_date || null,
        purpose: blankToNull(form.purpose),
        intended_use: blankToNull(form.intended_use),
        intended_users: blankToNull(form.intended_users),
        property_rights: blankToNull(form.property_rights),
        scope_of_work: blankToNull(form.scope_of_work),
      };
      const request = job
        ? supabase.from("assignments").update(values).eq("id", job.id).select("id").single()
        : supabase
            .from("assignments")
            .insert({
              ...values,
              organization_id: organizationId,
              ...(subjectLotId ? { subject_lot_id: subjectLotId } : {}),
            })
            .select("id")
            .single();
      const { data, error } = await request;
      if (error) {
        throw new Error(
          error.code === "23505" ? "Another job already uses that file number." : error.message,
        );
      }
      return data.id;
    },
    onSuccess: async (id) => {
      await queryClient.invalidateQueries({ queryKey: ["jobs"] });
      toast.success(job ? "Job updated" : "Job added");
      onOpenChange(false);
      onSaved?.(id);
    },
    onError: (error) => toast.error(error.message),
  });

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (form.file_no.trim() === "") {
      toast.error("Enter a file number.");
      return;
    }
    save.mutate();
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl">
            {job ? "Edit appraisal job" : "New appraisal job"}
          </DialogTitle>
          <DialogDescription>Only the file number is required.</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2">
          <Field label="File number" htmlFor="job-file-no">
            <Input
              id="job-file-no"
              value={form.file_no}
              onChange={(e) => set("file_no")(e.target.value)}
              required
            />
          </Field>
          <Field label="Client" htmlFor="job-client">
            <ChoiceSelect
              id="job-client"
              value={form.client_id}
              onChange={set("client_id")}
              options={clientOptions}
            />
          </Field>
          <Field label="Stage" htmlFor="job-stage">
            <ChoiceSelect
              id="job-stage"
              value={form.workflow_stage}
              onChange={set("workflow_stage")}
              options={choices(JOB_STAGES)}
            />
          </Field>
          <Field label="Priority" htmlFor="job-priority">
            <ChoiceSelect
              id="job-priority"
              value={form.priority}
              onChange={set("priority")}
              options={choices(JOB_PRIORITIES)}
            />
          </Field>
          <Field label="File status" htmlFor="job-status">
            <ChoiceSelect
              id="job-status"
              value={form.status}
              onChange={set("status")}
              options={choices(JOB_STATUSES)}
            />
          </Field>
          <Field label="Due date" htmlFor="job-due">
            <Input
              id="job-due"
              type="date"
              value={form.due_at}
              onChange={(e) => set("due_at")(e.target.value)}
            />
          </Field>
          <Field label="Inspection" htmlFor="job-inspection">
            <Input
              id="job-inspection"
              type="datetime-local"
              value={form.inspection_at}
              onChange={(e) => set("inspection_at")(e.target.value)}
            />
          </Field>
          <Field label="Effective date of value" htmlFor="job-effective">
            <Input
              id="job-effective"
              type="date"
              value={form.effective_date}
              onChange={(e) => set("effective_date")(e.target.value)}
            />
          </Field>
          <Field label="Purpose" htmlFor="job-purpose" className="sm:col-span-2">
            <Input
              id="job-purpose"
              value={form.purpose}
              onChange={(e) => set("purpose")(e.target.value)}
            />
          </Field>
          <Field label="Intended use" htmlFor="job-intended-use">
            <Input
              id="job-intended-use"
              value={form.intended_use}
              onChange={(e) => set("intended_use")(e.target.value)}
            />
          </Field>
          <Field label="Intended users" htmlFor="job-intended-users">
            <Input
              id="job-intended-users"
              value={form.intended_users}
              onChange={(e) => set("intended_users")(e.target.value)}
            />
          </Field>
          <Field label="Property rights" htmlFor="job-rights" className="sm:col-span-2">
            <Input
              id="job-rights"
              value={form.property_rights}
              onChange={(e) => set("property_rights")(e.target.value)}
            />
          </Field>
          <Field label="Scope of work" htmlFor="job-scope" className="sm:col-span-2">
            <Textarea
              id="job-scope"
              rows={3}
              value={form.scope_of_work}
              onChange={(e) => set("scope_of_work")(e.target.value)}
            />
          </Field>
          <DialogFooter className="sm:col-span-2">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={save.isPending}>
              {save.isPending ? "Saving…" : job ? "Save changes" : "Add job"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
