import { createFileRoute, redirect } from "@tanstack/react-router";

// The app has no public pages: / sends everyone to the jobs list, which asks for sign-in.
export const Route = createFileRoute("/")({
  beforeLoad: () => {
    throw redirect({ to: "/jobs" });
  },
});
