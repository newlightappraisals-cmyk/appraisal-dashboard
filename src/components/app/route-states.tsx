import { Link, useRouter, type ErrorComponentProps } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";

export function RouteError({ error, reset }: ErrorComponentProps) {
  const router = useRouter();
  return (
    <div className="rounded-md border border-border bg-card p-8 text-center">
      <h2 className="font-display text-xl">This page couldn't load</h2>
      <p className="mt-2 text-sm text-muted-foreground">
        {error instanceof Error ? error.message : "Something went wrong."}
      </p>
      <Button
        className="mt-5"
        onClick={() => {
          void router.invalidate();
          reset();
        }}
      >
        Try again
      </Button>
    </div>
  );
}

export function RecordNotFound({
  what,
  to,
}: {
  what: string;
  to: "/clients" | "/jobs" | "/properties";
}) {
  return (
    <div className="rounded-md border border-border bg-card p-8 text-center">
      <h2 className="font-display text-xl">{what} not found</h2>
      <p className="mt-2 text-sm text-muted-foreground">
        It may have been removed, or you may not have access to it.
      </p>
      <Button asChild className="mt-5" variant="outline">
        <Link to={to}>Back to the list</Link>
      </Button>
    </div>
  );
}
