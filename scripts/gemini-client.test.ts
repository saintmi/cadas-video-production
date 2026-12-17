import { describe, expect, it, vi } from "vitest";
import { createGeminiKeyScheduler, generateGeminiJson } from "./lib/gemini-client.mjs";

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

  it("retries a timed-out request with a fresh per-attempt abort signal", async () => {
    const base = { apiKey: "x".repeat(32), systemInstruction: "Return JSON.", prompt: "Audit." };
    const signals = [];
    const fetchImpl = vi.fn()
      .mockImplementationOnce((_url, init) => {
        signals.push(init.signal);
        return new Promise((_resolve, reject) => {
          init.signal.addEventListener("abort", () => {
            const error = new Error("aborted");
            error.name = "AbortError";
            reject(error);
          }, { once: true });
        });
      })
      .mockImplementationOnce((_url, init) => {
        signals.push(init.signal);
        return Promise.resolve(new Response(JSON.stringify({
          candidates: [{ finishReason: "STOP", content: { parts: [{ text: '{"ok":true}' }] } }]
        }), { status: 200 }));
      });
    const result = await generateGeminiJson({
      ...base,
      fetchImpl,
      timeoutMs: 10,
      maxAttempts: 2,
      sleep: vi.fn().mockResolvedValue(undefined)
    });
    expect(result.data).toEqual({ ok: true });
    expect(fetchImpl).toHaveBeenCalledTimes(2);
    expect(signals[0]).not.toBe(signals[1]);
    expect(signals[0].aborted).toBe(true);
    expect(signals[1].aborted).toBe(false);
  });

  it("marks a network failure after dispatch as ambiguous provider usage", async () => {
    const fetchImpl = vi.fn().mockRejectedValue(new TypeError("socket reset"));
    let caught;
    try {
      await generateGeminiJson({
        apiKey: "x".repeat(32),
        systemInstruction: "Return JSON.",
        prompt: "Audit.",
        fetchImpl,
        maxAttempts: 3
      });
    } catch (error) {
      caught = error;
    }
    expect(caught.code).toBe("GEMINI_TRANSPORT_UNKNOWN");
    expect(caught.requestMayHaveBeenAccepted).toBe(true);
    expect(fetchImpl).toHaveBeenCalledTimes(1);
  });

  it("does not retry timeouts when retryTimeouts is disabled", async () => {
    const fetchImpl = vi.fn().mockImplementation((_url, init) =>
      new Promise((_resolve, reject) => {
        init.signal.addEventListener("abort", () => {
          const error = new Error("aborted");
          error.name = "AbortError";
          reject(error);
        }, { once: true });
      })
    );
    await expect(generateGeminiJson({
      apiKey: "x".repeat(32),
      systemInstruction: "Return JSON.",
      prompt: "Audit.",
      fetchImpl,
      timeoutMs: 10,
      maxAttempts: 3,
      retryTimeouts: false
    })).rejects.toMatchObject({ code:"GEMINI_REQUEST_TIMEOUT", requestMayHaveBeenAccepted:true });
    expect(fetchImpl).toHaveBeenCalledTimes(1);
  });

  it("preserves billable usage and request identity when a 200 response cannot be parsed", async () => {
    const usageMetadata = {
      promptTokenCount: 100,
      candidatesTokenCount: 20,
      thoughtsTokenCount: 30,
      totalTokenCount: 150
    };
    const fetchImpl = vi.fn().mockResolvedValue(new Response(JSON.stringify({
      candidates: [{ finishReason: "STOP", content: { parts: [{ text: "not json" }] } }],
      usageMetadata
    }), { status: 200, headers: { "x-goog-request-id": "req-malformed-1" } }));
    let caught;
    try {
      await generateGeminiJson({
        apiKey: "x".repeat(32),
        systemInstruction: "Return JSON.",
        prompt: "Audit.",
        fetchImpl
      });
    } catch (error) {
      caught = error;
    }
    expect(caught).toBeInstanceOf(Error);
    expect(caught.code).toBe("GEMINI_RESPONSE_INVALID_JSON");
    expect(caught.providerResponseReceived).toBe(true);
    expect(caught.usage).toEqual(usageMetadata);
    expect(caught.responseId).toBe("req-malformed-1");
    expect(caught.model).toBe("gemini-3.8-flash");
    expect(caught.attempts).toBe(1);
  });

  it("fails closed on invalid JSON, safety stops, and quota errors", async () => {
    const base = { apiKey: "x".repeat(32), systemInstruction: "Return JSON.", prompt: "Audit." };
    await expect(generateGeminiJson({ ...base, fetchImpl: vi.fn().mockResolvedValue(new Response(JSON.stringify({ candidates: [{ finishReason: "STOP", content: { parts: [{ text: "not json" }] } }] }), { status: 200 })) })).rejects.toThrow(/not valid JSON/);
    await expect(generateGeminiJson({ ...base, fetchImpl: vi.fn().mockResolvedValue(new Response(JSON.stringify({ candidates: [{ finishReason: "SAFETY", content: { parts: [] } }] }), { status: 200 })) })).rejects.toThrow(/no usable candidate/);
    await expect(generateGeminiJson({ ...base, fetchImpl: vi.fn().mockResolvedValue(new Response(JSON.stringify({ error: { status: "RESOURCE_EXHAUSTED" } }), { status: 429 })) })).rejects.toThrow(/Do not rotate keys/);
  });
});


describe("Gemini project-aware key scheduler", () => {
  it("fails over to a different project after 429 without rotating within the exhausted project", async () => {
    const scheduler = createGeminiKeyScheduler({
      keys: [
        { key: "a".repeat(32), projectId: "shared-project-01" },
        { key: "b".repeat(32), projectId: "shared-project-01" },
        { key: "c".repeat(32), projectId: "separate-project-02" }
      ],
      quotaCooldownMs: 60_000
    });
    const fetchImpl = vi.fn()
      .mockResolvedValueOnce(new Response(JSON.stringify({ error: { status: "RESOURCE_EXHAUSTED" } }), { status: 429 }))
      .mockResolvedValueOnce(new Response(JSON.stringify({ candidates: [{ finishReason: "STOP", content: { parts: [{ text: '{"ok":true}' }] } }] }), { status: 200 }));
    const result = await generateGeminiJson({
      scheduler,
      model: "gemini-3.8-flash",
      systemInstruction: "Return JSON.",
      prompt: "Audit.",
      fetchImpl,
      sleep: vi.fn(),
      maxAttempts: 2
    });
    expect(result.data).toEqual({ ok: true });
    expect(result.keySlot).toBe(3);
    expect(result.quotaProjectId).toBe("separate-project-02");
    expect(fetchImpl).toHaveBeenCalledTimes(2);
  });

  const makeKeys = (count, projectFor = (index) => "project-" + String(index + 1).padStart(4, "0")) =>
    Array.from({ length: count }, (_, index) => ({
      key: String(index + 1).padStart(32, "k"),
      projectId: projectFor(index),
      accountAlias: "account-" + (index + 1)
    }));

  it("rotates fairly across 152 configured credentials and wraps without leaking key material", () => {
    const scheduler = createGeminiKeyScheduler({ keys: makeKeys(152) });
    const slots = [];
    for (let index = 0; index < 153; index += 1) {
      const lease = scheduler.acquire("gemini-3.8-flash");
      slots.push(lease.index);
      lease.release();
    }
    expect(slots.slice(0, 152)).toEqual(Array.from({ length: 152 }, (_, index) => index));
    expect(slots[152]).toBe(0);
    expect(scheduler.snapshot()).toHaveLength(152);
    expect(JSON.stringify(scheduler.snapshot())).not.toContain("kkkk");
  });

  it("applies 429 cooldown to every credential in the same project and model only", () => {
    let now = 1_000;
    const scheduler = createGeminiKeyScheduler({
      keys: makeKeys(3, (index) => index < 2 ? "shared-project-01" : "separate-project-02"),
      now: () => now,
      quotaCooldownMs: 10_000
    });
    const first = scheduler.acquire("gemini-3.8-flash");
    first.release({ status: 429, code: "RESOURCE_EXHAUSTED" });
    const secondModel = scheduler.acquire("gemini-4-carbon");
    expect(secondModel.index).toBe(1);
    secondModel.release();
    const separateProject = scheduler.acquire("gemini-3.8-flash");
    expect(separateProject.index).toBe(2);
    separateProject.release();
    const blockedScheduler = createGeminiKeyScheduler({
      keys: makeKeys(2, () => "shared-project-01"),
      now: () => now,
      quotaCooldownMs: 10_000
    });
    const blocked = blockedScheduler.acquire("gemini-3.8-flash");
    blocked.release({ status: 429, code: "RESOURCE_EXHAUSTED" });
    expect(() => blockedScheduler.acquire("gemini-3.8-flash")).toThrow(/cooling down/);
    now += 10_001;
    expect(blockedScheduler.acquire("gemini-3.8-flash").index).toBe(1);
  });

  it("disables only credentials with auth failures and applies transient cooldown per credential", () => {
    let now = 5_000;
    const scheduler = createGeminiKeyScheduler({
      keys: makeKeys(3),
      now: () => now,
      transientCooldownMs: 2_000
    });
    const first = scheduler.acquire();
    first.release({ status: 401 });
    expect(scheduler.snapshot()[0].disabled).toBe(true);
    const second = scheduler.acquire();
    expect(second.index).toBe(1);
    second.release({ status: 503 });
    expect(scheduler.snapshot()[1].cooldownUntil).toBe(7_000);
    const third = scheduler.acquire();
    expect(third.index).toBe(2);
    third.release();
    now += 2_001;
    expect(scheduler.acquire().index).toBe(1);
  });


  it("does not rotate between legacy keys when their project quota is unmapped", () => {
    const scheduler = createGeminiKeyScheduler({ keys: ["a".repeat(32), "b".repeat(32)] });
    const lease = scheduler.acquire("gemini-3.8-flash");
    lease.release({ status: 429, code: "RESOURCE_EXHAUSTED" });
    expect(() => scheduler.acquire("gemini-3.8-flash")).toThrow(/cooling down/);
  });

  it("makes lease release idempotent and rejects an all-disabled pool", () => {
    const scheduler = createGeminiKeyScheduler({ keys: makeKeys(1) });
    const lease = scheduler.acquire();
    lease.release({ status: 403 });
    lease.release({ status: 403 });
    expect(scheduler.snapshot()[0].inFlight).toBe(0);
    expect(() => scheduler.acquire()).toThrow(/All Gemini API keys are disabled/);
  });
});
