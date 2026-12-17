import { describe, expect, it } from "vitest";
import { classifyAiError, validateAiJobScope } from "./ai-authoring-consumer.js";

const base={
  chapter_code:"G04-M01",session_id:"M01-C1-O1",provider:"google_gemini",
  model_id:"gemini-3.8-flash",source_fingerprint:"a".repeat(64),prompt_sha256:"b".repeat(64),
  request_manifest:{chapterCode:"G04-M01",sessionId:"M01-C1-O1",sourceFingerprint:"a".repeat(64),promptSha256:"b".repeat(64)}
};

describe("AI authoring worker guardrails",()=>{
  it("accepts only the initial G04-M01 O1 pilot shape",()=>expect(()=>validateAiJobScope(base)).not.toThrow());
  it("rejects unsupported grades and chapters before provider invocation",()=>{
    expect(()=>validateAiJobScope({...base,chapter_code:"G05-M01"})).toThrow(/restricted to G04-M01/);
  });
  it("rejects non-O1 sessions in the first worker slice",()=>{
    expect(()=>validateAiJobScope({...base,session_id:"M01-C1-O2"})).toThrow(/restricted to G04-M01/);
  });
  it("requires queue manifest identity to match its row",()=>{
    expect(()=>validateAiJobScope({...base,request_manifest:{chapterCode:"G04-M02",sessionId:"M01-C1-O1",sourceFingerprint:"a".repeat(64),promptSha256:"b".repeat(64)}})).toThrow(/does not match/);
  });
  it("rejects a request manifest whose source hash differs from the queue row",()=>{
    expect(()=>validateAiJobScope({...base,request_manifest:{...base.request_manifest,sourceFingerprint:"c".repeat(64)}})).toThrow(/fingerprints do not match/);
  });
  it("classifies provider quota exhaustion without rotating around it",()=>{
    expect(classifyAiError(new Error("RESOURCE_EXHAUSTED quota exceeded")).code).toBe("RESOURCE_EXHAUSTED");
    expect(classifyAiError(new Error("GEMINI_KEY_POOL_COOLDOWN")).code).toBe("GEMINI_KEY_POOL_COOLDOWN");
  });
  it("keeps generic failures retryable rather than disguising them as quota",()=>{
    expect(classifyAiError(new Error("filesystem upload failed")).code).toBe("AI_AUTHORING_FAILED");
  });
});
