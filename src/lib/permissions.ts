/** Organization roles that may only view records. Everyone else on the team may add and edit. */
const VIEW_ONLY_ROLES = new Set(["read_only"]);

export function canEditRecords(role: string | null | undefined): boolean {
  if (!role) return false;
  return !VIEW_ONLY_ROLES.has(role);
}
