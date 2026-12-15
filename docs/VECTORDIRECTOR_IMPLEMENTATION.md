# VectorDirector Studio — Implementation Plan

## Product decision

VectorDirector is a new production mode inside the existing AI Video Factory Studio. It is not a replacement application and must not change the behaviour of existing episode types.

The target audience is a creator producing polished, monetisable YouTube videos and Shorts in a consistent professional 2D illustrated-vector art direction.

## Visual direction

Use the supplied reference images as the visual target:
- editorial flat 2D vector illustration;
- expressive, story-specific human characters;
- carefully composed illustrated environments with foreground, midground and background depth;
- warm, deliberate palettes, subtle gradients and restrained texture;
- clean silhouettes, readable poses and clear visual hierarchy;
- bold kinetic typography and infographic scenes when the story benefits from them.

Create new characters for each story by default. Maintain a consistent art-direction bible across every scene in a given video. Do not force the same cast across unrelated stories.

Avoid the low-quality shortcut of generating one static image per scene and applying only a zoom/pan. Prefer layered SVG artwork and real pose, expression, prop, and camera animation. Use still-image motion only as a labelled fallback when a shot cannot be represented reliably with vector assets.

## Production modes

1. Story Mode — character-led narrative, dialogue, expressive acting and detailed environments.
2. Explainer Mode — characters combined with diagrams, visual metaphors and information graphics.
3. Motion Graphics Mode — kinetic typography, icons, diagrams, charts and transitions.

All modes must inherit the same project-level art direction and export/quality settings.

## Inputs

- Topic, story, narration, or supplied script.
- Target platform and aspect ratio: YouTube 16:9, Shorts/Reels 9:16.
- Desired duration and language.
- Production mode.
- Art direction preset and optional visual reference notes.
- Narrator/voice preference.
- Quality tier and explicit cost ceiling.

Use sensible defaults and do not require the user to provide a complete screenplay.

## Agent responsibilities

1. Story editor: identify audience, premise, emotional arc, factual claims and intended takeaway.
2. Screenwriter: create natural spoken narration and dialogue; keep scene directions, shot labels and production metadata out of spoken text.
3. Art director: create a project visual bible covering palette, line weight, shapes, lighting, typography, character design and environment rules.
4. Character designer: generate story-specific character sheets with stable IDs, appearance descriptions, clothing, proportions, palette and expression/pose references.
5. Storyboard director: map every spoken beat to a purposeful visual shot with composition, action, camera and duration.
6. Animation director: specify layered asset motion, body/limb actions, expressions, prop interactions, parallax and transitions.
7. Audio editor: align narration, word-level captions, music and sound effects.
8. Quality editor: review factual support, narrative clarity, visual relevance, character continuity, caption accuracy, audio mix, pacing and render integrity.

Reuse the repository's existing agent, SVG/vector, voice timing, caption, frame-review, Remotion rendering and approval infrastructure wherever it already meets these requirements. Do not duplicate existing capabilities.

## Quality gates

- Script approval before visual production.
- Art-direction and character-sheet approval before full scene production.
- Storyboard/shot approval before expensive optional media generation.
- Per-shot visual review with actionable repair instructions.
- Final full-video review before render/export approval.
- Never auto-publish. Publishing remains a separate, explicit human action.

A shot must not pass merely because an image exists. Review whether the image depicts the narration, whether the action is understandable, whether characters remain on-model, and whether text is legible at mobile size.

## YouTube delivery requirements

- 16:9 master and 9:16 vertical cut where requested.
- 1080p minimum output, with higher resolutions only when the pipeline and source assets support them.
- Consistent frame rate and audio loudness.
- Burned-in captions plus downloadable SRT/VTT.
- Thumbnail, title, description, chapters and tags as a separate publishing package.
- Safe margins for captions and platform UI overlays.
- No claims of guaranteed virality, factual accuracy or "perfect" output; expose review status and known limitations.

## Architecture and safety constraints

- Keep the feature inside the existing Next.js Studio and existing monorepo packages.
- Add a dedicated VectorDirector entry point and workflow orchestration; share the existing pipeline services rather than fork them.
- Preserve existing episode forms, routes, database records and rendering behaviour.
- Use existing Supabase/storage and Railway deployment configuration; do not introduce a second database or deployment service without a demonstrated need.
- Keep secrets server-side and never expose provider keys to the browser.
- Respect provider licensing and cost limits. "Free" means no new per-video paid media provider is required for the vector-first path; agent/API usage, hosting, storage and voice may still incur costs.
- Make optional AI video/image providers opt-in and clearly disclose estimated cost before use.

## Implementation sequence

### Phase 1 — repository audit and isolated foundation
- Confirm current route structure, episode schemas, workflow actions, approval states, render composition and persistence.
- Add this specification on an isolated feature branch.
- Record extension points before touching shared pipeline behaviour.

### Phase 2 — dedicated Studio experience
- Add VectorDirector as a distinct entry point.
- Build the concise brief form, project art-direction panel, character sheets and storyboard review.
- Keep it iPad-friendly and responsive.

### Phase 3 — workflow integration
- Connect the new modes to existing script, vector drawing, timeline, voice/caption, frame review and render services.
- Add story-specific character continuity and richer shot-direction data where the current schema lacks it.

### Phase 4 — test and release
- Add unit/integration tests for validation, continuity metadata, approvals and cost guards.
- Run typecheck, test suite and production build.
- Verify existing episode workflows are unchanged.
- Open a pull request; do not merge or change Railway production deployment until the user approves.

## Acceptance criteria

- Existing AI Video Factory workflows continue to work unchanged.
- A user can start a VectorDirector project from a topic, story, narration or script.
- Story-specific characters remain visually consistent within a project.
- Scenes use varied purposeful compositions and real vector motion rather than repeated static zooms.
- Narration and captions remain synchronised and production directions are never spoken.
- The user can review and approve the script, character/art direction, storyboard/preview and final export.
- No content is published without explicit user approval.
- Cost estimates and provider dependencies are visible before production.
