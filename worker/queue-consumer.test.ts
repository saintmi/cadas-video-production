import { describe, expect, it } from "vitest";
import { parseObjectUri } from "./object-storage.js";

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
