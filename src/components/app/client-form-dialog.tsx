import { useMutation, useQueryClient } from "@tanstack/react-query";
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
import { CLIENT_STATUSES, CLIENT_TYPES } from "@/lib/appraisal-data";
import { blankToNull } from "@/lib/format";

type Client = Tables<"clients">;

export function ClientFormDialog({
  open,
  onOpenChange,
  organizationId,
  client,
  onSaved,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  organizationId: string;
  client?: Client;
  onSaved?: (clientId: string) => void;
}) {
  const queryClient = useQueryClient();
  const [form, setForm] = useState({
    legal_name: client?.legal_name ?? "",
    display_name: client?.display_name ?? "",
    client_code: client?.client_code ?? "",
    client_type: client?.client_type ?? "company",
    status: client?.status ?? "active",
    industry: client?.industry ?? "",
    preferred_contact_method: client?.preferred_contact_method ?? "",
    notes: client?.notes ?? "",
  });
  const set = (key: keyof typeof form) => (value: string) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  const save = useMutation({
    mutationFn: async () => {
      const values = {
        legal_name: form.legal_name.trim(),
        display_name: blankToNull(form.display_name),
        client_code: blankToNull(form.client_code),
        client_type: form.client_type,
        status: form.status,
        industry: blankToNull(form.industry),
        preferred_contact_method: blankToNull(form.preferred_contact_method),
        notes: blankToNull(form.notes),
      };
      const request = client
        ? supabase.from("clients").update(values).eq("id", client.id).select("id").single()
        : supabase
            .from("clients")
            .insert({ ...values, organization_id: organizationId })
            .select("id")
            .single();
      const { data, error } = await request;
      if (error) {
        throw new Error(
          error.code === "23505" ? "Another client already uses that client code." : error.message,
        );
      }
      return data.id;
    },
    onSuccess: async (id) => {
      await queryClient.invalidateQueries({ queryKey: ["clients"] });
      toast.success(client ? "Client updated" : "Client added");
      onOpenChange(false);
      onSaved?.(id);
    },
    onError: (error) => toast.error(error.message),
  });

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (form.legal_name.trim() === "") {
      toast.error("Enter the client's legal name.");
      return;
    }
    save.mutate();
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-xl">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl">
            {client ? "Edit client" : "New client"}
          </DialogTitle>
          <DialogDescription>Only the legal name is required.</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2">
          <Field label="Legal name" htmlFor="client-legal-name" className="sm:col-span-2">
            <Input
              id="client-legal-name"
              value={form.legal_name}
              onChange={(e) => set("legal_name")(e.target.value)}
              required
            />
          </Field>
          <Field label="Display name" htmlFor="client-display-name">
            <Input
              id="client-display-name"
              value={form.display_name}
              onChange={(e) => set("display_name")(e.target.value)}
            />
          </Field>
          <Field label="Client code" htmlFor="client-code">
            <Input
              id="client-code"
              value={form.client_code}
              onChange={(e) => set("client_code")(e.target.value)}
            />
          </Field>
          <Field label="Type" htmlFor="client-type">
            <ChoiceSelect
              id="client-type"
              value={form.client_type}
              onChange={set("client_type")}
              options={choices(CLIENT_TYPES)}
            />
          </Field>
          <Field label="Status" htmlFor="client-status">
            <ChoiceSelect
              id="client-status"
              value={form.status}
              onChange={set("status")}
              options={choices(CLIENT_STATUSES)}
            />
          </Field>
          <Field label="Industry" htmlFor="client-industry">
            <Input
              id="client-industry"
              value={form.industry}
              onChange={(e) => set("industry")(e.target.value)}
            />
          </Field>
          <Field label="Preferred contact method" htmlFor="client-contact-method">
            <Input
              id="client-contact-method"
              value={form.preferred_contact_method}
              onChange={(e) => set("preferred_contact_method")(e.target.value)}
              placeholder="Email, phone…"
            />
          </Field>
          <Field label="Notes" htmlFor="client-notes" className="sm:col-span-2">
            <Textarea
              id="client-notes"
              rows={3}
              value={form.notes}
              onChange={(e) => set("notes")(e.target.value)}
            />
          </Field>
          <DialogFooter className="sm:col-span-2">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={save.isPending}>
              {save.isPending ? "Saving…" : client ? "Save changes" : "Add client"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
