# G05-M01 Canva pre-video audit protocol

Status: design specification; the automated visual runner is not yet implemented. This gate is mandatory before O1/O2 video assembly.

## Inputs
- Canva design snapshot (page count, page dimensions, text elements, element bounding boxes, font/color metadata, media IDs).
- Full-resolution PNG exports for every page, named `O1-page-01.png` ... `O1-page-10.png` and `O2-page-01.png` ... `O2-page-10.png`.
- Canonical source materials, narration text, and a machine-readable arithmetic fixture set.
- AI vision review JSON with page-by-page evidence and explicit PASS/FAIL/REVIEW statuses.

## Gate A — deterministic content backtest
- Check all 20 pages exist in the snapshot and every page is 1920x1080.
- Compare visible text and examples with canonical raw materials and narration.
- Recalculate every arithmetic expression with integer arithmetic; reject incorrect answers, correction signs, intermediate values, and inconsistent repeated examples.
- Enforce Indonesian thousands separators (dot) for whole-number teaching examples.
- Verify place-value order and grouping labels: jutaan, ribuan, satuan for a 9-digit grouped example.
- Reject missing operands, orphaned correction values, ambiguous equality chains, and answer/result conflicts.
- Verify all instructional examples have a complete sequence: original problem, easier equivalent, computation, correction, final result.

## Gate B — raster and layout inspection
- Inspect every exported page at native resolution with Sharp (Node) or Pillow/OpenCV (Python).
- Fail if an export is below 1920x1080, has an unexpected aspect ratio, is blank/corrupt, or is missing.
- Compare embedded media dimensions to rendered display dimensions; flag any image enlarged beyond its native pixel dimensions.
- Compute blur/sharpness metrics as a heuristic only; compare crops at 100% and 200% for text/image artifacts.
- Use Canva element bounds to detect off-canvas text, overlap, clipped text boxes, and insufficient safe margins.
- Run OCR (Tesseract or equivalent) to detect text that is absent, truncated, duplicated, or materially different from the design snapshot.

## Gate C — contrast and visual accessibility
- Compute WCAG contrast ratios for text over solid fills: minimum 4.5:1 for ordinary text and 3:1 for large text.
- For image/gradient backgrounds, sample the actual exported pixels behind text bounding boxes; use worst-case local contrast, not just the declared font color.
- Flag thin fonts, small text, long paragraphs, high-saturation backgrounds, busy imagery behind text, and color-only meaning.
- Require a visual review of the exported slide at presentation size and phone-size preview. No claim of eye comfort is based on color alone.

## Gate D — AI vision review
- Review each full-resolution page and contact sheet for pixelation, contrast, clipping, overlap, visual noise, hierarchy, diagram correctness, and age-appropriate clarity.
- AI must return structured JSON per page: `sharpness`, `contrast`, `legibility`, `clipping`, `visual_hierarchy`, `pedagogical_clarity`, `issues[]`, `status`.
- AI review is advisory for factual mathematics. Arithmetic and number-format correctness must pass deterministic checks first.
- A second pass compares the deck sequence to the student learning objective, prior knowledge, worked examples, guided practice, independent response, feedback/reveal, and summary.

## Gate E — student delivery readiness
- Distinguish worked examples from actual checkpoints. A checkpoint must pause before the answer, require a learner response, and provide a later reveal or feedback.
- Ensure one main idea per page, readable step-by-step progression, visible operation/correction signs, and a short recap.
- For each objective, include: explanation, worked example, guided attempt, independent checkpoint, feedback/reveal, and summary.
- Teacher/student trials are not an engineering blocker. This gate is a technical content/layout audit; final academic decisions remain with the owner.

## Final decision
- `PASS_CANVA_PREVIDEO_AUDIT`: all deterministic, raster, contrast, layout, and AI-review gates pass.
- `FAIL_CANVA_PREVIDEO_AUDIT`: a factual error, illegible/clipped text, corrupted export, or critical visual defect exists.
- `BLOCKED_CANVA_PREVIDEO_AUDIT`: required full-resolution exports, snapshot, or AI review evidence is missing.
- No video render, Charon narration mux, thumbnail package, or YouTube packaging starts while status is FAIL or BLOCKED.

## Recommended implementation
Use a hybrid pipeline: Node.js + existing `sharp` dependency for CI-native image metadata, pixel and geometry checks; Python Pillow/OpenCV + OCR for deeper image analysis where useful; a vision-capable model for page-level visual/pedagogical review. Store the machine-readable report and per-page evidence as CI artifacts. Do not put Canva tokens, Voice Studio credentials, or AI provider keys in the repository or in chat.
