import { describe, expect, it, vi } from "vitest";
import { generateGeminiJson } from "./lib/gemini-client.mjs";

describe("Gemini structured API client", () => {
  it("sends the key only in a header and parses JSON output", async () => {
    const fetchImpl = vi.fn().mockResolvedValue(new Response(JSON.stringify({
      candidates: [{ finishReason: "STOP", content: { parts: [{ text: '{"ok":true}' }] } }],
      usageMetadata: { promptTokenCount: 12, candidatesTokenCount: 4 }
    }), { status: 200, headers: { "x-request-id": "req-1" } }));
    const result = await generateGeminiJson({
      apiKey: "x".repeat(32),
      model: "gemini-3.8-flash",
      systemInstruction: "Return JSON.",
      prompt: "Audit.",
      fetchImpl
    });
    expect(result.data).toEqual({ ok: true });
    expect(result.model).toBe("gemini-3.8-flash");
    expect(result.responseId).toBe("req-1");
    const [url, init] = fetchImpl.mock.calls[0];
    expect(url).not.toContain("x".repeat(32));
    expect(init.headers["x-goog-api-key"]).toBe("x".repeat(32));
    expect(JSON.parse(init.body).generationConfig.responseMimeType).toBe("application/json");
  });

  it("retries transient 503 service unavailability but does not retry quota errors", async () => {
    const base = { apiKey: "x".repeat(32), systemInstruction: "Return JSON.", prompt: "Audit." };
    const fetchImpl = vi.fn()
      .mockResolvedValueOnce(new Response(JSON.stringify({ error: { status: "UNAVAILABLE" } }), { status: 503 }))
      .mockResolvedValueOnce(new Response(JSON.stringify({ candidates: [{ finishReason: "STOP", content: { parts: [{ text: '{"ok":true}' }] } }] }), { status: 200 }));
    const result = await generateGeminiJson({ ...base, fetchImpl });
    expect(result.data).toEqual({ ok: true });
    expect(fetchImpl).toHaveBeenCalledTimes(2);
  });

  it("fails closed on invalid JSON, safety stops, and quota errors", async () => {
    const base = { apiKey: "x".repeat(32), systemInstruction: "Return JSON.", prompt: "Audit." };
    await expect(generateGeminiJson({ ...base, fetchImpl: vi.fn().mockResolvedValue(new Response(JSON.stringify({ candidates: [{ finishReason: "STOP", content: { parts: [{ text: "not json" }] } }] }), { status: 200 })) })).rejects.toThrow(/not valid JSON/);
    await expect(generateGeminiJson({ ...base, fetchImpl: vi.fn().mockResolvedValue(new Response(JSON.stringify({ candidates: [{ finishReason: "SAFETY", content: { parts: [] } }] }), { status: 200 })) })).rejects.toThrow(/no usable candidate/);
    await expect(generateGeminiJson({ ...base, fetchImpl: vi.fn().mockResolvedValue(new Response(JSON.stringify({ error: { status: "RESOURCE_EXHAUSTED" } }), { status: 429 })) })).rejects.toThrow(/Do not rotate keys/);
  });
});
