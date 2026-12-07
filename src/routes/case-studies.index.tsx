import { createFileRoute, redirect } from "@tanstack/react-router";

// Case studies now live on the Projects page; keep the old URL working.
export const Route = createFileRoute("/case-studies/")({
  beforeLoad: () => {
    throw redirect({ to: "/projects", hash: "case-studies", replace: true });
  },
});
