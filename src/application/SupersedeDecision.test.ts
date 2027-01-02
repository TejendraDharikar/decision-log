import { describe, it, expect } from "vitest";
import { Decision } from "@/domain/Decision";
import { InMemoryDecisionRepository } from "@/test-support/InMemmoryDecisionRepository";
import { NotFoundError } from "./errors";
import { SupersedeDecision } from "./SupersedeDecision";

async function setup() {
  const decisions = new InMemoryDecisionRepository();
  for (const id of ["old", "new", "pending"]) {
    const decision = Decision.propose({ id, title: id, reason: "Because", authorId: "u1" });
    if (id !== "pending") decision.approve({ id: "u2", role: "lead" });
    await decisions.save(decision);
  }
  return { decisions, useCase: new SupersedeDecision(decisions) };
}

describe("SupersedeDecision", () => {
  it("supersedes the old decision and leaves the new one approved", async () => {
    const { decisions, useCase } = await setup();

    await useCase.execute({ oldDecisionId: "old", newDecisionId: "new" });

    const old = await decisions.findById("old");
    expect(old?.status).toBe("superseded");
    expect(old?.supersededBy).toBe("new");
    expect((await decisions.findById("new"))?.status).toBe("approved");
  });

  it("refuses a replacement that is not approved", async () => {
    const { decisions, useCase } = await setup();

    await expect(
      useCase.execute({ oldDecisionId: "old", newDecisionId: "pending" }),
    ).rejects.toThrow("Replacement must be approved");
    expect((await decisions.findById("old"))?.status).toBe("approved");
  });

  it.each([
    { oldDecisionId: "nope", newDecisionId: "new" },
    { oldDecisionId: "old", newDecisionId: "nope" },
  ])("throws NotFoundError for $oldDecisionId -> $newDecisionId", async (input) => {
    const { useCase } = await setup();
    await expect(useCase.execute(input)).rejects.toThrow(NotFoundError);
  });
});
