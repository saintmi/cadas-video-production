# YouTube Publishing Package

CADAS Video produces a local upload-ready publishing pack alongside each reviewed final video. This package is separate from the immutable learning-video artifact.

## Files
- `youtube-thumbnail.png`: branded 1280×720 PNG thumbnail.
- `youtube-metadata.json`: title, description, tags, hashtags, category, language, suggested playlist and chapter timestamps.
- `youtube-title.txt`, `youtube-description.txt`, `youtube-tags.csv`: copy/paste/import helpers.
- `youtube-package-report.json`: dimensions, MIME type, thumbnail SHA-256, theme and explicit `prepared_not_published` state.
- `youtube-upload-checklist.json`: operator decisions for audience/Made for Kids, visibility, altered/synthetic content, paid promotion, license, captions, playlist and human review.

## Visual themes
- `math-chalkboard`: dark chalkboard, subtle grid, warm yellow emphasis; mathematics.
- `concept-spotlight`: blue/teal treatment; definitions and concept explanations.
- `practice-challenge`: plum and orange treatment; exercises, worked examples and challenges.
- `general-learning`: calm blue learning identity for other subjects.

Theme changes visual art direction, not content truth. The official logo is bundled locally from `saintmi/cadas-cara-cerdas/docs/cadas-logo.png`; thumbnail generation does not make a runtime network request.

## Metadata constraints and policy
- Indonesian is the default language.
- Education category 27 is a suggestion that operators may change.
- Title is capped at 100 characters, description at 5,000 characters and tags at 30. The tag list is also capped at 500 weighted characters total (including inter-tag separators and quoting overhead for multi-word tags). Each tag is capped at 100 characters.
- Chapters are created only from supplied timestamps, sorted chronologically. When supplied, manual chapters must start at 00:00, include at least three timestamps, have at least 10 seconds per chapter, and remain inside the video duration.
- Do not include student identity, private links, checkpoint answers or reviewer notes.
- Public title/description text is sanitized for invalid angle brackets and control characters while preserving paragraph breaks.
- No keyword stuffing, misleading claims, irrelevant tags or guaranteed-score promises.
- The operator must proofread title, description, spelling, thumbnail readability, logo placement, content accuracy and rights before uploading.
- Playlist title is a suggestion; it does not create a YouTube playlist.
- Audience classification is left blank for an explicit operator decision; the school grade alone is not used to decide Made for Kids. Visibility defaults to private until reviewed. Altered/synthetic-content disclosure, paid promotion and license also require operator decisions.

## Usage
`npm run youtube:build -- <input.json> [output-directory]`

An example input is provided in `examples/youtube-g07-m04.json`. When `chapterCode` is registered and no output directory is passed, the package is written to that chapter dossier under `production/chapters/.../outputs/`. The package contains an input snapshot, source provenance and reusable theme reference. The renderer uses Sharp and the locally bundled CADAS logo, and can run without internet access. CI retains the chapter-scoped generated package as a downloadable workflow artifact for 14 days.

## Explicit boundary
This step does not upload or publish to YouTube, schedule videos, create playlists, upload captions or set monetization. Those actions require YouTube OAuth consent, a selected channel, quota handling and explicit operator action.


## Thematic lesson experience

For a curriculum chapter with a registered theme, add `chapterCode` to the input. The generator resolves the chapter's thematic title, academic subtitle, story premise, learner role, visual motifs, and O1/O2/O3/Teacher Clinic arc. It then emits:
- `creative-brief.json` — learner-facing creative and instructional contract;
- `lesson-storyboard.json` — six-beat engagement arc (hook, discover, explain, guided mission, challenge, reflect) plus the session arc;
- thematic YouTube title and description with the academic topic still explicit.

G07-M04 has the canonical academic title **Bentuk Aljabar dan Persamaan Linear**. **Laboratorium Kode Aljabar** is a proposed story wrapper, not yet curriculum/editorial approved. Its reusable theme reference is `mission-lab-investigation`. The story attracts attention, but the student must still learn the actual mathematical concept. The generator requires explicit learning objectives and keeps the existing operator review and academic approval gates.

Current registry coverage is an initial pilot, not yet the complete class 4–9 thematic curriculum. Add chapter entries only from an approved curriculum theme source; do not invent a title or silently substitute a generic theme for an unknown chapter code.


## Chapter-scoped storage and provenance

Each chapter has its own permanent folder under `production/chapters/`. Do not use a shared temporary output folder for official chapter deliverables. Registered chapter runs automatically route their output to the chapter dossier and record:
- canonical chapter code/title and proposed/approved theme status;
- pinned curriculum repository ref and source paths;
- reusable cross-subject theme ID and a copy of the exact theme reference used;
- input JSON snapshot and generated creative brief/storyboard;
- thumbnail, metadata, tags, upload checklist and package report.

Use a new artifact/version folder for new video/HTML iterations. Keep prior approved/released artifacts immutable. The GitHub Actions artifact is a convenient retained copy; for durable repository history, reviewed chapter outputs must be committed to their dossier. A CI pass is not academic approval.

## Publication verification gate

The live publisher does not mark an upload `published_verified` immediately after YouTube returns a video ID. It polls the YouTube Data API until `processingDetails.processingStatus=succeeded` and `status.uploadStatus=processed`, confirms the returned channel ID, and compares YouTube's processed duration with the local MP4 duration (default tolerance: 2 seconds). Processing timeout, failed/rejected upload, channel mismatch or duration mismatch blocks creation of the publication record. The timeout and polling interval can be controlled with `YOUTUBE_PROCESSING_TIMEOUT_SECONDS` and `YOUTUBE_PROCESSING_POLL_SECONDS`.

The G04 HTML builder accepts only publication records containing the matching chapter/session ID, video ID/URLs, completed processing/upload statuses, positive processed duration and the source MP4 SHA-256. This is machine-side processing evidence; it does **not** replace playback testing from a representative student account/device or owner approval of visibility and audience settings.
