import { useSuspenseQuery } from "@tanstack/react-query";
import { getRouteApi } from "@tanstack/react-router";

import { membershipQuery } from "@/lib/appraisal-data";
import { canEditRecords } from "@/lib/permissions";

const authenticatedRoute = getRouteApi("/_authenticated");

/** Membership of the signed-in person; only for components under the signed-in pages. */
export function useMembership() {
  const { user } = authenticatedRoute.useRouteContext();
  const { data: membership } = useSuspenseQuery(membershipQuery(user.id));
  return { user, membership, canEdit: canEditRecords(membership?.role) };
}
