import { createFileRoute, redirect } from "@tanstack/react-router";

// The app has no public pages: / sends everyone to the home page, which asks for sign-in.
export const Route = createFileRoute("/")({
  beforeLoad: () => {
    throw redirect({ to: "/home" });
  },
});
