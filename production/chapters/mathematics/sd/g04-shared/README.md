# G04 Shared Program Records

This folder contains cross-chapter records for G04 M01–M09. Chapter-specific academic content remains in each chapter's three source documents.

## Active records
- [Session architecture](G04-SESSION-ARCHITECTURE.md) — one concise 48-session allocation and instructional contract.
- [Teacher/QA delivery master](G04-SESSION-DELIVERY-MAP.md) — answer-key-bearing source; teacher/reviewer only.
- [Student-safe delivery map](G04-SESSION-STUDENT-DELIVERY-MAP.md) — derived safe data for the student HTML generator.
- [HTML/video player contract](G04-HTML-VIDEO-PLAYER.md).
- [Cross-chapter coherence QA](qa/G04-CROSS-CHAPTER-COHERENCE.md).
- [Integrated audit](../G04-INTEGRATED-AUDIT.md).

## Security boundary
The student HTML builder must read only the student-safe delivery map. Teacher answer keys, reviewer notes, and teacher clinic content must never enter student output. Never merge the two delivery maps.

The original long-form session architecture is retained under `archive/` for traceability; it is no longer a second maintained session map.
