import type { ReactNode } from "react";

import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { humanize } from "@/lib/format";
import { cn } from "@/lib/utils";

const TONES: Record<string, string> = {
  active: "bg-accent text-accent-foreground",
  open: "bg-accent text-accent-foreground",
  urgent: "bg-destructive text-destructive-foreground",
  high: "bg-destructive/15 text-destructive",
  cancelled: "bg-muted text-muted-foreground line-through",
  archived: "bg-muted text-muted-foreground",
  inactive: "bg-muted text-muted-foreground",
  closed: "bg-muted text-muted-foreground",
};

export function Pill({ value }: { value: string | null | undefined }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-sm px-2 py-0.5 text-xs font-medium whitespace-nowrap",
        (value && TONES[value]) ?? "bg-secondary text-secondary-foreground",
      )}
    >
      {humanize(value)}
    </span>
  );
}

export function PageHeader({
  eyebrow,
  title,
  actions,
}: {
  eyebrow?: ReactNode;
  title: ReactNode;
  actions?: ReactNode;
}) {
  return (
    <div className="mb-6 grid grid-cols-[minmax(0,1fr)_auto] items-end gap-4 border-b border-border pb-5">
      <div className="min-w-0">
        {eyebrow ? (
          <div className="mb-1 text-xs font-medium tracking-widest text-muted-foreground uppercase">
            {eyebrow}
          </div>
        ) : null}
        <h1 className="truncate font-display text-3xl tracking-tight">{title}</h1>
      </div>
      <div className="flex shrink-0 items-center gap-2">{actions}</div>
    </div>
  );
}

export function Panel({
  title,
  children,
  className,
}: {
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("rounded-md border border-border bg-card", className)}>
      <h2 className="border-b border-border px-5 py-3 text-xs font-semibold tracking-widest text-muted-foreground uppercase">
        {title}
      </h2>
      <div className="p-5">{children}</div>
    </section>
  );
}

export function Detail({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="min-w-0">
      <dt className="text-xs text-muted-foreground">{label}</dt>
      <dd className="mt-0.5 text-sm break-words whitespace-pre-wrap">{children || "—"}</dd>
    </div>
  );
}

export function EmptyNote({ children }: { children: ReactNode }) {
  return <p className="text-sm text-muted-foreground">{children}</p>;
}

export function Field({
  label,
  htmlFor,
  children,
  className,
}: {
  label: string;
  htmlFor: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("grid gap-1.5", className)}>
      <Label htmlFor={htmlFor}>{label}</Label>
      {children}
    </div>
  );
}

export function ChoiceSelect({
  id,
  value,
  onChange,
  options,
}: {
  id: string;
  value: string;
  onChange: (value: string) => void;
  options: readonly { value: string; label: string }[];
}) {
  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger id={id}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {options.map((option) => (
          <SelectItem key={option.value} value={option.value}>
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

export function choices(values: readonly string[]) {
  return values.map((value) => ({ value, label: humanize(value) }));
}
