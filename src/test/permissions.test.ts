import { describe, expect, it } from "vitest";

import { canEditRecords } from "@/lib/permissions";

describe("canEditRecords", () => {
  it("lets working roles add and edit", () => {
    for (const role of ["owner", "admin", "appraiser", "reviewer", "staff"]) {
      expect(canEditRecords(role)).toBe(true);
    }
  });

  it("keeps read_only members and people without a membership view-only", () => {
    expect(canEditRecords("read_only")).toBe(false);
    expect(canEditRecords(null)).toBe(false);
    expect(canEditRecords(undefined)).toBe(false);
  });
});
