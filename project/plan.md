# Familiar — Project Specification & Five-Day Build Plan

> The unfamiliar, made familiar.

**Hackathon:** Sarvam Beta Testers — Bulbul v4 Pro  
**Development:** December 25–29, 2026  
**Submission buffer:** December 30 (confirm official cutoff)  
**Planning assumption:** Solo developer, 2–3 hours/day, 10–15 hours total.

## 1. Product overview

Familiar is an AI-powered accessibility platform that turns information about unfamiliar real-world situations into interactive, multilingual, voice-powered preparation experiences. It is designed primarily for autistic people who find uncertainty or unfamiliar environments difficult, while also being useful to people with sensory sensitivities, communication preferences or language barriers.

Instead of reading a generic guide, a user can explore a sequence of scenes, listen to example conversations, choose how to respond, and optionally explore changes to the expected routine. They control the language, audio playback and pace. The goal is to make environments more predictable, not to train people to behave neurotypically.

### Problem and research hypothesis

Preparatory social narratives, visual guides and familiarisation interventions have been studied in contexts such as dental appointments and air travel. Existing approaches provide a rationale for this project, but do not establish that AI-generated audio simulations deliver the same benefits. Familiar tests the hypothesis that expressive, multilingual synthetic speech and interactive scenarios can make preparation resources easier to create, personalize and distribute.

Research starting point: [Virtual reality air travel familiarisation study](https://pmc.ncbi.nlm.nih.gov/articles/PMC8992860/). Verify the paper's population, methods and findings before citing it in the submission. Add verified dental and social narrative research to the README. Do not claim clinically proven anxiety reduction, treatment efficacy or universal usefulness.

### Value proposition

The organization knows what happens. AI determines how to present it. Bulbul brings the dialogue to life. The user decides how to experience it.

## 2. Users and use cases

| Audience | Workflow | Example |
|---|---|---|
| Individuals and families | Describe a situation, generate and explore a generic preview | First haircut, first college day |
| Organizations | Supply factual information, review generated scenes and publish a link | Clinic includes a preparation link in an appointment email |
| Accessibility and healthcare professionals | Recommend or customize a preparation resource | Occupational therapist shares a reviewed dental visit experience |

Other future settings include airports, hospitals, public transport, museums, restaurants and workplaces. The MVP focuses on a fictional dental clinic and an optional generic airport example. Do not imply a real organization endorses the product.

## 3. Core product modules

### Familiar Studio — Create, review, publish

- Accept a title, situation description, steps, available accommodations and optional image URLs.
- Generate a structured scenario using a Sarvam LLM.
- Show generated scenes and dialogue in a simple editable form; no drag-and-drop editor.
- Distinguish creator-supplied facts from illustrative conversations and hypothetical events.
- Require creator review before publishing; label content creator-reviewed, not independently verified.
- Save a published snapshot and return a public read-only link. Do not collect patient details.

### Familiar Engine — Generate and execute

- Convert input into a bounded scenario graph (approximately 4–6 main scenes and 1–2 optional branches).
- Validate structure, character references, transitions, entry point and reachable ending.
- Preserve factual constraints; do not invent clinic policies, guarantees or medical advice.
- Translate dialogue into supported languages, preserving meaning and identifiers.
- Map character and delivery preferences to the actual Bulbul beta API.
- Execute pre-generated branches locally; no LLM call required for every choice.

### Familiar Player — Explore at your own pace

- Show current scene, short explanation, optional image and speaker-labelled transcript.
- Play distinct character voices using Bulbul v4 Pro; no autoplay.
- Provide pause, replay, playback speed, previous step, exit and skip audio.
- Offer clearly labelled choices, including asking for assistance or taking a break.
- Make unexpected scenarios opt-in and skippable.
- Offer language selection and neutral/expressive delivery where supported.
- No scores, timers, forced progression or claims of correct social behavior.

## 4. Example end-to-end flow

A fictional clinic provides: patients check in, wait, meet the dentist; a support person is allowed and breaks can be requested. AI generates arrival, reception, waiting, examination and departure scenes. The creator reviews the draft and publishes it. A visitor opens the link, selects a supported language and plays a receptionist dialogue. They choose to request a break or explore an optional delay. The player follows the appropriate branch and uses a consistent character voice.

A generic self-generated experience uses the same Studio but is clearly labelled illustrative, not a venue-specific guide.

## 5. MVP scope and priorities

### P0 — Essential (build in this order)

- [ ] Confirm beta credentials and synthesize one real Bulbul v4 Pro audio clip.
- [ ] Define scenario schema and create a hand-authored dental fixture.
- [ ] Build a working player with audio controls and branching.
- [ ] Generate valid scenario JSON from a short creator brief.
- [ ] Add simple review/edit UI and publishing to a shareable link.
- [ ] Demonstrate two supported languages and distinct character voices; expressive vs neutral comparison if the API permits.
- [ ] Deploy, test and record actual beta model feedback.

### P1 — Only after the core flow works

- [ ] Optional image URLs and a second airport example.
- [ ] In-session audio caching and prefetch of likely next dialogue.
- [ ] Additional languages, optional ambient audio with independent volume, richer editing.
- [ ] A small landing page and experience gallery (a minimal homepage can serve both).

### P2 — Explicitly out of scope

Authentication, organization dashboards, billing, PDF ingestion/RAG, vector databases, free-form live AI conversations, speech recognition, multi-agent orchestration, VR/3D, clinical assessments, complex workflow editors and native mobile apps.

## 6. Technology stack

| Layer | Choice |
|---|---|
| Framework | Next.js 16 App Router + TypeScript |
| UI | Tailwind CSS v4, shadcn/ui, Lucide React |
| Animation | motion/react only if needed; respect reduced motion |
| State | React state/context; no extra state library required |
| Validation | Zod |
| Scenario generation / translation | Sarvam LLM or supported Sarvam translation API, server-side |
| Speech | Sarvam Bulbul v4 Pro beta, server-side adapter |
| Playback | HTMLAudioElement, object URLs, playbackRate |
| Persistence | MongoDB Atlas + MongoDB Node driver |
| Deployment | Vercel |
| Testing | Manual acceptance tests, small validator unit tests; Playwright smoke test if time permits |

Use existing familiar tools. Do not introduce a separate Express backend. Keep secrets server-side. Confirm beta endpoint, speaker IDs, supported languages, delivery controls, rate limits and response format from the Discord documentation before implementation. No assumed emotion parameter is an official API contract.

## 7. Architecture

```mermaid
flowchart TD
  A[Creator brief] --> B[Server scenario generation]
  B --> C[Zod and graph validation]
  C --> D[Creator review]
  D --> E[Published MongoDB snapshot]
  E --> F[Experience player]
  F --> G[Local scene state machine]
  G --> H[Translation if needed]
  H --> I[Server Bulbul adapter]
  I --> J[Audio playback and transcript]
  J --> G
```

### Suggested project structure

```text
app/
  page.tsx
  studio/page.tsx
  e/[id]/page.tsx
  api/experience/generate/route.ts
  api/experience/publish/route.ts
  api/speech/route.ts
  api/translate/route.ts
components/
  studio/
  player/
  ui/
lib/
  sarvam/llm.ts
  sarvam/bulbul.ts
  engine/validator.ts
  engine/prompts.ts
  db.ts
schemas/experience.ts
fixtures/dental.ts
AGENTS.md
.env.example
```

### Data contract (internal, not Sarvam API)

```ts
type Delivery = 'neutral' | 'gentle' | 'welcoming' | 'formal';
interface Character {
  id: string;
  name: string;
  voiceRole: string;
}
interface Dialogue {
  id: string;
  characterId: string;
  text: string;
  delivery: Delivery;
}
interface Choice {
  label: string;
  nextSceneId: string;
  optionalUnexpected?: boolean;
}
interface Scene {
  id: string;
  title: string;
  description: string;
  imageUrl?: string;
  dialogue: Dialogue[];
  choices: Choice[];
  terminal?: boolean;
}
interface Experience {
  schemaVersion: 1;
  title: string;
  sourceLanguage: string;
  kind: 'generic' | 'organization';
  sourceBrief: string;
  startSceneId: string;
  characters: Character[];
  scenes: Scene[];
}
```

Use Zod as the runtime source of truth and infer TypeScript types from it. Enforce unique IDs, valid references, bounded text and graph size, reachable terminal nodes, and a non-surprise route to completion. Reject malformed output or retry once. Keep a known-good fixture available. Store publication ID, timestamps and reviewed snapshot separately from the generated schema. Track visited scene IDs in the player to support back navigation.

### API contracts

| Endpoint | Input | Output |
|---|---|---|
| POST /api/experience/generate | Creator brief | Validated experience draft |
| POST /api/experience/publish | Reviewed experience | Public ID and URL |
| POST /api/translate | Dialogue/text and target language | Translated text with stable IDs |
| POST /api/speech | Text, language, character role, delivery preference | Audio bytes or documented audio response |
| GET /e/[id] | Public ID | Server-rendered published experience |

For a public demo, limit input size, generation frequency and API spend. Use a server-side rate limiter suitable for the deployment or restrict generation to a demo access code if necessary. Use unguessable publication IDs, read-only public snapshots, and do not expose source briefs containing private information. Never expose API keys to the browser. Do not accept arbitrary remote file fetches. Handle timeouts and errors with retry controls and text-only fallback.

### Environment variables

```dotenv
SARVAM_API_KEY=
SARVAM_LLM_MODEL=
SARVAM_TTS_MODEL=
MONGODB_URI=
MONGODB_DB=familiar
```

Names above are application conventions; populate model identifiers using the official beta documentation.

## 8. Design and accessibility

Direction: warm editorial minimalism inspired by Notion, Mistral, Linear and Headspace, without copying them. Familiar should feel like a mature consumer product, not a clinical dashboard or children's game.

- Canvas #F8F7F2, ink #242A25, forest #315D4D, sage #DCE8D8, muted clay #E8B89C (decorative accent only unless contrast passes).
- Geist or Manrope for UI; optional Instrument Serif headline accents; Noto Sans script fonts for supported Indian languages.
- Doorway/pathway motif, restrained borders, generous spacing and clear hierarchy.
- Homepage: headline “The unfamiliar, made familiar.”, sample experience and create CTA.
- Studio: one form, draft preview, edit fields, publish action.
- Player: predictable single-column content, optional desktop journey sidebar, readable transcript, clearly labelled audio and navigation controls.
- Keyboard navigation, visible focus, semantic HTML, accessible contrast, generous touch targets, mobile layout, reduced motion, no autoplay/flashing.
- Keep imagery optional, avoid sudden sound, do not rely on color alone, and do not use a decorative waveform as a misleading progress indicator.

## 9. Five-day feature-wise development plan

### Day 1 — Dec 25: De-risk Bulbul and establish the vertical slice (2–3h)

- [ ] 20 min: Initialize Next.js, shadcn, environment and repository; write AGENTS.md.
- [ ] 40 min: Read beta docs, test credentials, speakers and supported delivery/language controls; implement speech adapter.
- [ ] 35 min: Define Zod schema and create a valid dental fixture with a branch.
- [ ] 45 min: Build a minimal player that renders a scene and plays real speech.
- [ ] 10 min: Commit and record API observations.

**Exit criterion:** A real Bulbul audio clip plays in the browser from a fixture scene. If beta access fails, contact the organizers immediately; use a clearly labelled mock only for development, not as a claimed beta integration.

### Day 2 — Dec 26: Complete player and scenario generation (2–3h)

- [ ] 45 min: Implement scene transitions, back history, optional branch and ending.
- [ ] 30 min: Add pause/replay/speed, transcript and audio error handling.
- [ ] 60 min: Implement generation prompt, API route, JSON parsing and graph validation.
- [ ] 15 min: Test generated scenario in the same player; commit.

**Exit criterion:** A new brief produces a validated graph that the player can execute. Keep the fixture as fallback.

### Day 3 — Dec 27: Studio and shareable publishing (2–3h)

- [ ] 45 min: Build creator form and generation loading/error states.
- [ ] 40 min: Add simple scene/dialogue editing and review confirmation.
- [ ] 45 min: Connect MongoDB, publish snapshot, implement public experience route and copy-link action.
- [ ] 20 min: Test creation to playback in a fresh browser; commit.

**Exit criterion:** Creator generates, reviews and publishes an experience; another visitor can open the link without login.

### Day 4 — Dec 28: Personalization and accessibility (2–3h)

- [ ] 45 min: Implement two supported languages and translation, including choices and transcripts.
- [ ] 30 min: Map supported voices/delivery preferences; maintain character consistency.
- [ ] 30 min: Add unexpected-event opt-in and text-only fallback; prevent overlapping audio when navigating.
- [ ] 35 min: Mobile, keyboard, focus, contrast and reduced-motion checks.
- [ ] 10 min: Commit; freeze scope.

**Exit criterion:** The same published experience can be explored in two languages with working audio and user-controlled pacing. If expressive controls are unavailable, demonstrate supported speaker styles honestly.

### Day 5 — Dec 29: Deployment, evaluation and demo readiness (2–3h)

- [ ] 30 min: Deploy to Vercel, configure secrets and verify public URL.
- [ ] 35 min: Run end-to-end acceptance checks; fix critical failures.
- [ ] 40 min: Test 10–15 representative speech samples and record observations.
- [ ] 25 min: Polish homepage and prepare reliable demo fixture.
- [ ] 20 min: README, limitations, research references and demo rehearsal; commit.

**Exit criterion:** A deployed, reproducible end-to-end demo with genuine Bulbul feedback and no known critical blockers.

### Dec 30 — Submission buffer

Record demo, verify hackathon requirements and deadline, submit repository and live URL, fix only critical issues. Do not add major features. If daily availability is below two hours, drop the second example, advanced editing and landing polish first; preserve real Bulbul playback, branching and generation.

## 10. Beta evaluation plan

Use a small repeatable test set covering narrator, receptionist, dentist and announcement-style dialogue. Compare neutral and expressive delivery only if supported. Record actual speaker/model settings, language, text, time to first playable audio, intelligibility, pronunciation issues, consistency, perceived comfort and errors. Use a table like:

| Sample | Language | Speaker/settings | Latency | Observations |
|---|---|---|---|---|
| D01 | TBD | TBD | TBD | TBD |

No invented measurements. If feasible, invite consenting autistic adults or accessibility professionals to provide voluntary usability feedback; avoid collecting diagnoses or sensitive data. Compare the same content with different speech delivery while holding other factors constant if assessing the contribution of voice. Report preferences and limitations, not clinical efficacy.

## 11. Acceptance checklist

- [ ] Real Bulbul audio plays; failure leaves transcript usable.
- [ ] Characters are distinguishable and consistent where supported.
- [ ] Generated graph passes validation and reaches an ending.
- [ ] Optional unexpected events are never forced.
- [ ] Creator can review/edit and publish a snapshot.
- [ ] Public link works in a fresh browser and on mobile.
- [ ] Language changes update both displayed text and spoken text.
- [ ] Audio stops on navigation; pause/replay and speed work.
- [ ] Keyboard focus is visible; no autoplay or forced motion.
- [ ] No secrets or sensitive patient data are exposed.
- [ ] Hypothetical events and creator-reviewed information are clearly labelled.
- [ ] README documents actual model capabilities, limitations and test results.

## 12. Submission narrative and demo

**Pitch:** Existing familiarisation resources can be difficult to personalize and produce at scale. Familiar explores how expressive multilingual speech and AI-generated interactive scenarios can make preparation experiences easier to create and access, while keeping the user in control.

**2–3 minute demo:** 0:00 problem and research rationale; 0:25 enter clinic brief and generate; 0:55 review/publish; 1:15 open visitor link and demonstrate distinct voices and language; 1:55 choose a branch or request a break; 2:20 show real Bulbul findings and limitations.

Deliverables: deployed application, repository, README with setup instructions, short demo video, beta feedback report and verified research references. Confirm official submission requirements separately.

## 13. Instructions for coding agents

Use this document as the project source of truth. Implement one feature at a time. Reuse existing components and types; do not introduce new dependencies without a concrete need. Keep provider adapters isolated. Never invent beta API parameters. Validate generated data, keep keys server-side, preserve accessibility requirements, and run lint/type checks after each feature. Do not add P2 features. Prefer a working vertical slice over visual complexity. Update the checklist and document unresolved issues honestly.

## 14. Open decisions and risks

- Beta access, supported languages, expressive controls, latency and quotas are not yet verified.
- Actual daily availability is unknown; the schedule assumes 2–3 hours per day.
- Clinical effectiveness, adoption and novelty are hypotheses, not established outcomes.
- The sample clinic is fictional; no real institutional partnership is assumed.
- Public publishing without full authentication is a limited hackathon design, not production-ready organization management.
- The exact submission cutoff must be confirmed with Sarvam.