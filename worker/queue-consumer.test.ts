import { describe, expect, it } from "vitest";
import { parseObjectUri } from "./object-storage.js";
import { isCandidateValidationRecordEligible } from "./queue-consumer.js";

describe("candidate render validation evidence", () => {
  const valid = { phase: "pre_render", inputSha256: "a".repeat(64), manifestSha256: "a".repeat(64) };

  it.each(["pass", "review", "fail"])("accepts %s as candidate evidence when bound to the exact manifest", (status) => {
    expect(isCandidateValidationRecordEligible({ ...valid, status })).toBe(true);
  });

  it("rejects missing, unknown, wrong-phase, and hash-mismatched validation evidence", () => {
    expect(isCandidateValidationRecordEligible({ ...valid, status: "pending" })).toBe(false);
    expect(isCandidateValidationRecordEligible({ ...valid, status: "pass", phase: "post_render" })).toBe(false);
    expect(isCandidateValidationRecordEligible({ ...valid, status: "pass", inputSha256: "b".repeat(64) })).toBe(false);
    expect(isCandidateValidationRecordEligible({ ...valid, status: "pass", inputSha256: "short" })).toBe(false);
  });
});

describe("private object-storage URI contract", () => {
  it("accepts only the configured S3 bucket and decodes object keys", () => {
    expect(parseObjectUri("s3://cadas-private/assets/slide%201.png", "cadas-private")).toBe("assets/slide 1.png");
  });
  it("rejects another bucket and non-S3 schemes", () => {
    expect(() => parseObjectUri("s3://other-bucket/assets/a.png", "cadas-private")).toThrow();
    expect(() => parseObjectUri("https://example.com/a.png", "cadas-private")).toThrow();
  });
  it("rejects empty and traversal keys", () => {
    expect(() => parseObjectUri("s3://cadas-private/", "cadas-private")).toThrow();
    expect(() => parseObjectUri("s3://cadas-private/a/../secret", "cadas-private")).toThrow();
  });
});
