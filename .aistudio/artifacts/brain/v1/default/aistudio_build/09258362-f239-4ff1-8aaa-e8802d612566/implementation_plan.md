# Narration-Synced Timeline, Storyboard & Image Prompt Studio

Upgrade the selected Script & Narration section and the underlying Cue pipeline so every spoken phrase maps 1:1 with its exact Timecode, Storyboard visual concept, camera/editing direction, and ready-to-use Image Prompt—ensuring visuals like the 2569 election atmosphere, questioning citizen reaction, Parliament assembly, Prime Minister with Cabinet, and Judiciary appear at the exact moment they are spoken.

## User Review & Critical Decisions

> [!IMPORTANT]
> The user clarified that the existing 6-chapter breakdown grouped multiple distinct spoken concepts under mismatched imagery (for example, showing a Parliament exterior while discussing the 2569 election, or lacking a questioning-citizen beat before naming the three branches). This plan splits the narration into **phrase-accurate Cue beats** inside the selected Script panel and aligns both visual assets and AI prompt generation to those exact words.

- **Confirmed Direction (From User Feedback)**: Map exact spoken cues to literal, emotionally aligned Storyboard beats and Image Prompts:
  - `"ถ้าเรามองภาพการเมืองไทยหลังการเลือกตั้งปี 2569"` → **บรรยากาศการเลือกตั้ง** (Election atmosphere & polling station)
  - `"จะเห็นได้ชัดเลยว่า สถาบันการเมืองส่วนกลางของเรา ไม่ว่าจะเป็น"` → **ภาพคนสงสัย / ตั้งคำถาม** (Thoughtful/questioning citizen expression)
  - `"รัฐสภา"` → **การประชุมในสภา** (Parliamentary assembly in session)
  - `"คณะรัฐมนตรี"` → **นายกฯ พร้อมกับคณะรัฐมนตรีทั้งหลาย** (Prime Minister and Cabinet ministers)
  - `"ศาล หรือองค์กรอิสระต่าง ๆ"` → **ศาลตุลาการ** (Judiciary courtroom & scales of justice)
- **Recommended Default — Script Panel Layout**: Preserve the 4-paragraph reading structure in the selected Script column (`#script`) while embedding an interactive Cue-by-Cue Storyboard & Image Prompt breakdown directly beneath/within each paragraph, plus a switch between the **01:50 Verbatim Cues (35+ beats)** and the **Active Master Blueprint** (e.g., 21:29 or custom generated blueprints).
- **Recommended Default — Visual Playback Sync**: Extend the canvas player to resolve **Cue-level visual overrides** first (falling back to Scene-level media), and generate dedicated editorial documentary images for the five flagship opening cues so playback immediately reflects the corrected sequence.

---

## 1. Overview & Core Concept

- **What It Does**: Transforms the static 4-paragraph script block into a synchronized **Narration Cue, Storyboard & Image Prompt Workbench**. Every sentence or breath-group across all 4 paragraphs displays its exact Timecode (`MM:SS.d – MM:SS.d`), duration, spoken text, literal Thai Storyboard direction, cut/camera pacing, and bilingual Image Prompt (`EN` for image/video generators + `TH` director note).
- **Target Audience & Context**: Documentary video editors, scriptwriters, and motion directors using Siam Civic Studio who need zero-ambiguity alignment between voiceover phrases, B-roll selection, AI image generation, and subtitle timing.
- **Key Value**: Eliminates guesswork and visual-audio drift. Editors can inspect a paragraph, click any spoken cue to preview that exact second in the Documentary Player, copy a tailored Image Prompt, send the prompt straight into the Image-to-Video Studio, or upload a custom photo directly for that single cue.

---

## 2. User Experience & Visual Design

### Key User Flows

1. **Paragraph-Aligned Cue Inspection**: In `#script`, the right-hand panel preserves the 4 narration paragraphs (highlighted as interactive cue-linked prose) paired with a structured **Cue Timeline & Prompt Deck** organized by Paragraph 1–4.
2. **Source Mode Switching**: A clean segmented control lets the editor switch between:
   - **01:50 Verbatim Cues** (phrase-by-phrase alignment across the 4 paragraphs, starting with Election → Questioning Citizen → Parliament Session → PM & Cabinet → Judiciary).
   - **Active Blueprint Cues** (dynamically tracks whatever `TimelineBlueprint` is active, including the 21:29 full cut or newly generated scripts).
3. **Interactive Cue Actions**:
   - **Play / Seek Cue**: Clicking a cue jumps the Documentary Player to `startSec` and highlights the active cue row as audio plays.
   - **Copy Image Prompt**: One-click copy of the English/Thai image prompt for external or internal generation.
   - **Send to Image-to-Video Studio**: Pre-fills the prompt and target scene/cue in the Image-to-Video workspace and scrolls smoothly into view.
   - **Assign Custom Image per Cue**: Upload a bespoke image for any individual cue (overriding the broad scene backdrop during that exact phrase) or reset back to default.
   - **AI Cue Prompt Refinement**: A button to regenerate or enrich Cue Storyboard & Image Prompts for any custom script using Gemini (`gemini-4-hydrogen`) with strict word-to-visual synchronization rules.
4. **Export Cue Sheet**: One-click export of all Cues + Storyboard descriptions + Image Prompts as Markdown or JSON/CSV for production handoff.

### Visual Identity & Theme

- **Aesthetic Direction**: Technical Documentary Broadcast & Curatorial Editorial—combining a calm dark slate drafting surface with crisp typographic hierarchy, tabular timecodes, and zero decorative clutter.
- **Color Palette & Tokens**: Preserves the studio's existing dark neutral architecture (`#0c0d0f` primary background grid, `#16181d` structural surfaces, `#e2e4e9` high-contrast editorial ink, and `#3b82f6` primary accent reserved strictly for active cue states, timecode anchors, and primary actions).
- **Typography & Hierarchy**:
  - *Headings*: `Syne` + `Noto Sans Thai` with `text-wrap: balance` to prevent orphan headline words.
  - *Narration & Editorial Prose*: `Plus Jakarta Sans` + `Noto Sans Thai` constrained to `max-w-2xl` (`65–75ch`) with `1.8` line-height for effortless Thai reading.
  - *Timecodes, Shot Specs & Durations*: `JetBrains Mono` with `tabular-nums` (`font-tabular`) for strict vertical alignment.
- **Component Styling & Anti-Slop Restraint**:
  - **Zero-Pill Metadata**: Timecodes, shot types, and sync offsets render as clean unboxed inline text separated by `·` rather than rounded pill badges.
  - **Single-Elevation Depth**: Hairline `1px` borders (`border-[#e2e4e9]/12`) and whitespace/hairline dividers (`divide-y divide-[#e2e4e9]/10`) instead of nested card stacks or thick left accent bars.
  - **Interactive Controls**: Single-line `whitespace-nowrap` buttons with `<= 200ms` transitions and visible focus rings.

### Interactive Feedback & Motion

- Clicking a cue immediately seeks the player (`<= 16ms` state update) and scrolls smoothly on demand.
- Active playback highlights the currently spoken cue phrase in the paragraph and expands/marks the active cue card.
- Copy actions provide immediate inline confirmation (`Check` icon + `"คัดลอก Prompt แล้ว"`), and AI prompt generation displays a clean inline loading indicator and recoverable error state.

---

## 3. Key Product Decisions & Trade-Offs

- **Decision 1: Cue-Level Media Overrides Alongside Scene-Level Media**
  - *Chosen Approach*: Add a `cueMedia` map (resolved by `cue.id` first, then falling back to `sceneMedia[cue.sceneId]`) in the canvas renderer and app state, alongside bespoke visual assets for the opening 5 cues.
  - *Why*: A single 8–30 second scene often contains rapid shifts (e.g., Election 2569 → Questioning Citizen → Parliament Session → PM & Cabinet → Judiciary). Scene-only media cannot switch images fast enough on exact words.
  - *Alternatives Considered*: Splitting the entire 01:50 documentary into 35 separate scenes. Rejected because it would fragment existing 6-chapter scene controls; Cue-level overrides keep both workflows compatible.

- **Decision 2: Phrase-Accurate Sub-Splitting of Opening Cues**
  - *Chosen Approach*: Refine the opening cues of Paragraph 1 so `"จะเห็นได้ชัดเลยว่า สถาบันการเมืองส่วนกลางของเรา ไม่ว่าจะเป็น"` maps cleanly to the questioning-citizen beat (`00:08.2 – 00:10.8`), followed immediately by `"รัฐสภา"`, `"คณะรัฐมนตรี"`, and `"ศาล หรือองค์กรอิสระต่าง ๆ"` with dedicated visual prompts.
  - *Why*: Directly resolves the mismatch identified by the user where `"สถาบันการเมืองส่วนกลางของเรา ไม่ว่าจะเป็น"` was previously bundled into the `"รัฐสภา"` cue.

- **Decision 3: Extending Blueprint Schema & AI Prompt Endpoint**
  - *Chosen Approach*: Add optional `imagePromptEn` and `visualBeatTh` fields to `BlueprintRow` and the server-side `gemini-4-hydrogen` structured JSON schema, plus a focused `/api/cues/prompts` endpoint for generating cue-level Storyboard & Image Prompts from any script text.
  - *Why*: Ensures both pre-built scripts and user-uploaded/generated scripts produce concrete, copyable Image Prompts synchronized to narration beats.

---

## 4. Technical Architecture & Data Strategy *(Technical Reference)*

### Architecture & Component Diagram

```text
┌───────────────────────────────────────────────────────────────────────────┐
│                         App Workspace State (React)                       │
│  activeBlueprint · sceneMedia · cueMedia · seekRequestSec · promptDraft   │
└───────────────┬───────────────────────────────┬───────────────────────────┘
                │                               │
                ▼                               ▼
┌───────────────────────────────┐ ┌─────────────────────────────────────────┐
│    DocumentaryPlayer Canvas   │ │   Script & Cue Storyboard Section       │
│  - Resolves cueMedia[cueId]   │ │   (#script — Selected Target Region)    │
│    else sceneMedia[sceneId]   │ │  - Source Switch: 01:50 vs Blueprint    │
│  - Renders verbatim subtitles │ │  - 4 Narration Paragraphs w/ inline     │
│  - Tracks live currentTime    │ │    clickable Cue highlights             │
└───────────────┬───────────────┘ │  - Cue Deck per Paragraph:              │
                │                 │    [Timecode · Visual Beat · Cut Spec]  │
                │                 │    [EN/TH Image Prompt + Copy + Upload] │
                │                 │    [Play Cue] + [Send to Image-to-Video]│
                │                 └─────────────┬───────────────────────────┘
                │                               │
                ▼                               ▼
┌───────────────────────────────┐ ┌─────────────────────────────────────────┐
│   ImageToVideoStudio          │ │   Express Server (/api/cues/prompts &   │
│  - Receives prefilled prompt  │ │   /api/blueprint/generate)              │
│    & target cue/scene         │ │  - @google/genai (gemini-4-hydrogen)    │
│  - Generates video clips via  │ │  - Word-synced Thai/EN visual prompt    │
│    gemini-omni-1.2-flash      │ │    generation via JSON responseSchema   │
└───────────────────────────────┘ └─────────────────────────────────────────┘
```

### Data Model & State

- **Cue Storyboard Metadata (`CueVisualSpec`)**: Maps each `CaptionCue` (`cue-01` .. `cue-35`, plus intro/outro) to:
  - `paragraphIndex` (`0 | 1 | 2 | 3` tying each cue directly to one of the 4 paragraphs in `#script`)
  - `visualBeatTh`: concise Thai visual subject (e.g., `"บรรยากาศการเลือกตั้ง"`, `"ภาพคนสงสัย / ตั้งคำถาม"`, `"การประชุมในสภา"`, `"นายกฯ พร้อมกับคณะรัฐมนตรี"`, `"ศาลตุลาการ"`)
  - `shotAndCut`: camera framing, movement, and cut timing (`Cut Type · Framing · Motion`)
  - `imagePromptEn`: detailed cinematic prompt ready for image/video generation
  - `defaultVisualUrl`: path to bespoke generated asset for flagship opening cues
- **Cue Media State (`cueMedia`)**: Stored alongside `sceneMedia` in React state (`Record<string, SceneMediaAssignment>`) with upload/reset handlers and `localStorage` persistence for custom images.
- **Extended `BlueprintRow`**: Adds `visualBeatTh` and `imagePromptEn` so AI-generated or 21:29 blueprints expose full storyboard prompts inside `#script` too.

### Interactive Component & State Mapping

- **Paragraph Prose Interaction**: Each of the 4 `<p>` elements in `#script` renders interactive cue spans; hovering or clicking a spoken phrase seeks the player and scrolls/highlights the matching Cue row below.
- **Cue Filter & Search**: Filter cues by paragraph (`All`, `P1`–`P4`) or search by keyword/visual subject.
- **Prompt Edit & Handoff**: Each cue's `imagePromptEn` can be edited inline, copied to clipboard, or dispatched to `ImageToVideoStudio` via a lifted `prefilledPrompt` + `prefilledTarget` prop.
- **AI Prompt Sync**: Calling `/api/cues/prompts` sends the script paragraphs and timing targets to `gemini-4-hydrogen` with a strict `responseSchema` enforcing literal visual-to-phrase matching (`visualSyncOffsetSec` within `±0.3s`), updating the displayed cues and prompts with loading and error recovery states.
