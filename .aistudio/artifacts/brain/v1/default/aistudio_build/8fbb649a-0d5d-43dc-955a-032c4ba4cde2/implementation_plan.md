# Implementation Plan - Dual-Mode Canvas Preview (01:50 vs Full 21:29)

1. **Extend DocumentaryPlayer & Data Model**:
   - Add support for a runtime duration mode (`"01:50"` vs `"21:29"`).
   - Dynamically generate 6 to 12 extended chapter scenes and caption cues from `DEFAULT_BLUEPRINT_2129` when `"21:29"` mode is selected.
   - Scale total duration from 110 seconds to 1,289 seconds (21:29 minutes) when in 21:29 mode.

2. **UI & State Integration**:
   - Add a prominent mode toggle switch ("โหมดพรีวิว 01:50" / "โหมดพรีวิวเต็ม 21:29") in `DocumentaryPlayer`.
   - Ensure the scrubbing timeline, canvas rendering, scene jump markers, and audio/video sync adapt instantly to the active mode.

3. **Build & Verification**:
   - Compile and lint applet to verify clean TypeScript build.
