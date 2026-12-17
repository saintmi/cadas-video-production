import { describe, expect, it } from "vitest";
import { normalizeGeminiUsage } from "./gemini-usage.mjs";

describe("Gemini billable usage normalization", () => {
  it("includes thinking tokens in billable output tokens", () => {
    expect(normalizeGeminiUsage({
      promptTokenCount: 1200,
      candidatesTokenCount: 800,
      thoughtsTokenCount: 500,
      totalTokenCount: 2500
    })).toEqual({
      promptTokenCount: 1200,
      candidatesTokenCount: 800,
      thoughtsTokenCount: 500,
      billableOutputTokenCount: 1300,
      totalTokenCount: 2500
    });
  });

  it("reconciles thinking tokens from total usage when the explicit field is omitted", () => {
    expect(normalizeGeminiUsage({
      promptTokenCount: 1200,
      candidatesTokenCount: 800,
      totalTokenCount: 2500
    }).billableOutputTokenCount).toBe(1300);
  });

  it("treats an omitted thinking count as zero only when total usage reconciles", () => {
    expect(normalizeGeminiUsage({
      promptTokenCount: 1200,
      candidatesTokenCount: 800,
      totalTokenCount: 2000
    }).billableOutputTokenCount).toBe(800);
  });

  it("fails closed when total usage cannot be reconciled", () => {
    expect(() => normalizeGeminiUsage({
      promptTokenCount: 1200,
      candidatesTokenCount: 800,
      totalTokenCount: 1900
    })).toThrow(/cannot be reconciled/);
  });

  it("rejects usage categories without an approved price mapping", () => {
    expect(() => normalizeGeminiUsage({
      promptTokenCount: 1200,
      candidatesTokenCount: 800,
      thoughtsTokenCount: 0,
      totalTokenCount: 2000,
      toolUsePromptTokenCount: 10
    })).toThrow(/tool-use prompt tokens/);
    expect(() => normalizeGeminiUsage({
      promptTokenCount: 1200,
      candidatesTokenCount: 800,
      thoughtsTokenCount: 0,
      totalTokenCount: 2000,
      cachedContentTokenCount: 10
    })).toThrow(/cached-content tokens/);
  });

  it("rejects missing or invalid token counters", () => {
    expect(() => normalizeGeminiUsage(null)).toThrow(/missing/);
    expect(() => normalizeGeminiUsage({
      promptTokenCount: -1,
      candidatesTokenCount: 800,
      totalTokenCount: 800
    })).toThrow(/invalid promptTokenCount/);
  });
});
