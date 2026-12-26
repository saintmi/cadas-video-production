# Numeria Adventure Storyboard Contract

Every scene in a Numeria-themed package must include:

| Field | Requirement |
|---|---|
| `sceneId`, `order` | Stable unique ID and contiguous order |
| `missionBeat` | Hook, exploration, concept, demonstration, checkpoint, consequence, transfer, or reward |
| `learningObjective` | One traceable objective from the lesson |
| `academicConcept` | Exact concept or skill being taught |
| `storyAction` | What the hero/companion/world does |
| `learnerReasoning` | What the learner should notice, predict, calculate, or decide |
| `narration` | Approved spoken script with language and timing target |
| `visualPrompt` | Provider-neutral environment, character, composition, and motion prompt |
| `negativePrompt` | Text/artifact/continuity/safety exclusions |
| `referenceAssetIds` | Existing asset IDs only; no invented file references |
| `deterministicOverlays` | Exact text, formulas, labels, graphs and timings |
| `checkpoint` | Question, pause point, expected response format, and answer concealment |
| `durationSeconds` | Target duration, later replaced by measured audio/scene timing |
| `continuityNotes` | Character, object, location, camera and palette constraints |
| `qaAssertions` | Verifiable academic and media conditions |

## Rules

- Story action must support the learning objective; do not add decorative quests that consume time without learning value.
- Formula transformations are authored and validated independently of generated footage.
- If the scene is explanation-dense, switch to a clean instructional composition while retaining the Numeria frame, avatar, or transition motif.
- Checkpoint answers must not appear in narration, on-screen text, generated frames, or metadata delivered to the student before the response.
- Reference asset IDs must resolve to a manifest entry containing a real file URI and verified SHA-256 before provider submission.
- The canonical storyboard is provider-neutral; adapters may transform prompt syntax but may not change academic content.
