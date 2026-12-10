import { describe, expect, it } from "vitest";

import {
  addressSearchTerm,
  isInProgress,
  isOutstanding,
  isOverdue,
  sortByDue,
} from "@/lib/job-rules";

const job = (workflow_stage: string, due_at: string | null = null) => ({ workflow_stage, due_at });
const now = new Date("2026-12-09T12:00:00Z");

describe("job rules", () => {
  it("counts a job as outstanding until it is delivered, invoiced, closed or cancelled", () => {
    expect(isOutstanding(job("received"))).toBe(true);
    expect(isOutstanding(job("on_hold"))).toBe(true);
    expect(isOutstanding(job("report_draft"))).toBe(true);
    for (const stage of ["delivered", "invoiced", "closed", "cancelled"]) {
      expect(isOutstanding(job(stage))).toBe(false);
    }
  });

  it("counts a job as being worked on from accepted through report draft", () => {
    expect(isInProgress(job("analysis"))).toBe(true);
    expect(isInProgress(job("received"))).toBe(false);
    expect(isInProgress(job("on_hold"))).toBe(false);
  });

  it("marks only outstanding jobs past their due date as overdue", () => {
    expect(isOverdue(job("analysis", "2026-12-01T12:00:00Z"), now)).toBe(true);
    expect(isOverdue(job("analysis", "2026-12-20T12:00:00Z"), now)).toBe(false);
    expect(isOverdue(job("delivered", "2026-12-01T12:00:00Z"), now)).toBe(false);
    expect(isOverdue(job("analysis"), now)).toBe(false);
  });

  it("lists the soonest due job first and undated jobs last", () => {
    const sorted = sortByDue([
      job("a"),
      job("b", "2026-12-20T00:00:00Z"),
      job("c", "2026-12-10T00:00:00Z"),
    ]);
    expect(sorted.map((j) => j.workflow_stage)).toEqual(["c", "b", "a"]);
  });

  it("looks up an address by its street part", () => {
    expect(addressSearchTerm(" 123  Main St, Surrey, BC ")).toBe("123 Main St");
  });
});
