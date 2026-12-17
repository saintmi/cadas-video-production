export function normalizeGeminiUsage(usage) {
  if (!usage || typeof usage !== "object") {
    throw new Error("Gemini usage metadata is missing; refusing unmetered output.");
  }
  const integer = (value, name, { required = true } = {}) => {
    if (value === undefined || value === null) {
      if (!required) return null;
      throw new Error("Gemini usage metadata is missing " + name + ".");
    }
    if (!Number.isSafeInteger(value) || value < 0) {
      throw new Error("Gemini usage metadata has invalid " + name + ".");
    }
    return value;
  };

  const promptTokenCount = integer(usage.promptTokenCount, "promptTokenCount");
  const candidatesTokenCount = integer(usage.candidatesTokenCount, "candidatesTokenCount");
  const toolUsePromptTokenCount = integer(usage.toolUsePromptTokenCount, "toolUsePromptTokenCount", { required: false }) ?? 0;
  const cachedContentTokenCount = integer(usage.cachedContentTokenCount, "cachedContentTokenCount", { required: false }) ?? 0;

  // This CADAS authoring request is text-only: it does not enable tools or
  // explicit context caching. Fail closed if provider usage reports either,
  // because those SKUs need their own approved pricing treatment.
  if (toolUsePromptTokenCount !== 0) {
    throw new Error("Gemini tool-use prompt tokens are not enabled for this authoring workflow; refusing ambiguous cost accounting.");
  }
  if (cachedContentTokenCount !== 0) {
    throw new Error("Gemini cached-content tokens are not enabled for this authoring workflow; refusing ambiguous cost accounting.");
  }

  const reportedThoughts = integer(usage.thoughtsTokenCount, "thoughtsTokenCount", { required: false });
  const totalTokenCount = integer(usage.totalTokenCount, "totalTokenCount", { required: false });
  const minimumKnownTotal = promptTokenCount + candidatesTokenCount;
  const thoughtsTokenCount = reportedThoughts ?? (totalTokenCount === null ? null : totalTokenCount - minimumKnownTotal);
  if (thoughtsTokenCount === null || thoughtsTokenCount < 0) {
    throw new Error("Gemini thinking-token usage cannot be reconciled; refusing to record an understated cost.");
  }
  const reconciledTotal = promptTokenCount + candidatesTokenCount + thoughtsTokenCount;
  if (totalTokenCount !== null && totalTokenCount !== reconciledTotal) {
    throw new Error("Gemini totalTokenCount does not reconcile with prompt, candidate and thinking tokens.");
  }

  return {
    promptTokenCount,
    candidatesTokenCount,
    thoughtsTokenCount,
    billableOutputTokenCount: candidatesTokenCount + thoughtsTokenCount,
    totalTokenCount: totalTokenCount ?? reconciledTotal
  };
}
