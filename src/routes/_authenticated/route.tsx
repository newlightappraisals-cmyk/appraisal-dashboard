import { useQueryClient, useSuspenseQuery } from "@tanstack/react-query";
import { Link, Outlet, createFileRoute, redirect, useNavigate } from "@tanstack/react-router";
import { LogOut } from "lucide-react";

import { RouteError } from "@/components/app/route-states";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { membershipQuery } from "@/lib/appraisal-data";
import { humanize } from "@/lib/format";

// The session lives in the browser, so the sign-in check cannot run on the server.
export const Route = createFileRoute("/_authenticated")({
  ssr: false,
  beforeLoad: async () => {
    const { data } = await supabase.auth.getUser();
    if (!data.user) throw redirect({ to: "/auth" });
    return { user: { id: data.user.id, email: data.user.email ?? "" } };
  },
  loader: ({ context }) => context.queryClient.ensureQueryData(membershipQuery(context.user.id)),
  errorComponent: RouteError,
  component: SignedInLayout,
});

const navLink =
  "border-b-2 border-transparent px-1 py-4 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground";
const navLinkActive = { className: "border-primary! text-foreground!" };

function SignedInLayout() {
  const { user } = Route.useRouteContext();
  const { data: membership } = useSuspenseQuery(membershipQuery(user.id));
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  async function handleSignOut() {
    await queryClient.cancelQueries();
    queryClient.clear();
    await supabase.auth.signOut();
    await navigate({ to: "/auth", replace: true });
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card">
        <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-6">
          <div className="flex min-w-0 items-center gap-8">
            <Link to="/home" className="shrink-0 font-display text-lg text-primary">
              Appraisal Dashboard
            </Link>
            <nav className="flex gap-5" aria-label="Main">
              <Link to="/home" className={navLink} activeProps={navLinkActive}>
                Home
              </Link>
              <Link to="/jobs" className={navLink} activeProps={navLinkActive}>
                Jobs
              </Link>
              <Link to="/clients" className={navLink} activeProps={navLinkActive}>
                Clients
              </Link>
              <Link to="/properties" className={navLink} activeProps={navLinkActive}>
                Properties
              </Link>
            </nav>
          </div>
          <div className="flex shrink-0 items-center gap-3">
            <div className="hidden text-right text-xs leading-tight sm:block">
              <div className="font-medium">{user.email}</div>
              <div className="text-muted-foreground">
                {membership
                  ? `${membership.organizationName} · ${humanize(membership.role)}`
                  : "No organization"}
              </div>
            </div>
            <Button variant="outline" size="sm" onClick={() => void handleSignOut()}>
              <LogOut className="size-4" />
              Sign out
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-8">
        {membership ? (
          <Outlet />
        ) : (
          <div className="mx-auto max-w-lg rounded-md border border-border bg-card p-8 text-center">
            <h1 className="font-display text-2xl">You don't have access yet</h1>
            <p className="mt-3 text-sm text-muted-foreground">
              You're signed in as {user.email}, but this account hasn't been added to an
              organization as an active member. Ask your administrator to add you, then sign in
              again.
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
