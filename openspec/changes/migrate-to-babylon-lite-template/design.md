## Context

The existing TypeScript/Vite game uses Babylon.js and Babylon GUI. The current
template is a React shell with a Lite 2D showcase, not a 3D game scene. Its
reference revision is `3a2d2f5adaa1824e691dd42f57ea78a0894edc3d`; check the
template's default branch again when implementing and record the revision used.

## Goals / Non-Goals

**Goals:** Recreate the experience as a game built on the latest template;
keep gameplay, assets, release metadata and the existing progress visual;
change movement, diagnostics, presentation and backend as specified.

**Non-Goals:** Modify either in-progress proposal or mark its outstanding
tasks complete. No commit before the user has played the complete result.

## Decisions

- Adopt the template shell and build integration as the starting structure,
  adapting project-specific identity and release workflows. A selective HUD
  copy would miss the requested template foundation.
- Use native Lite 3D APIs, evaluating lite-compat only where it shortens the
  port without mixing scene engines. Lite requires WebGPU; retain the shell
  and show an actionable message when initialization is unavailable or fails.
- Render all screen-space game HUD, completion UI and touch controls in React.
  Keep the existing world-space progress visual in Lite using appropriate
  scene primitives. Preserve its existing appearance and lifecycle; porting
  that rendering is distinct from completing its prior proposal.
- Map keyboard movement to fixed X/Z axes. Map the virtual joystick through
  the camera projection so diagonal input follows the matching screen angle.
  Preserve acceleration, analog dead zones, multi-touch, pointer capture,
  action activation, and world interactions.
- Use template viewport fitting, ratio ranges, orientation controls and local
  storage, setting portrait as the project's first-use default. React overlays
  follow the viewport and safe insets during resize, fullscreen, orientation,
  browser-chrome and DPR changes; no HUD panel text wraps.
- Use template diagnostics, preserving applicable game-specific controls and
  the resolution grid as shell extensions. Template Config uses C, while the
  game's Jump uses C: preserve Jump and move the shell shortcut to a distinct
  documented binding, while retaining the visible Config control. Preserve
  the version and artifact-size display and its release-build calculation.
- The shell owns dialog state and pauses simulation and input while any dialog
  is open. Clear held keys and captured touches on pause and reset elapsed-time
  baselines on resume to avoid a jump or stuck movement.
- React owns UI handlers, observers and state subscriptions. The game content
  owns the Lite engine, scene, textures, physics and world-space resources;
  release them and cancel pending async initialization on unmount, failure,
  restart and React StrictMode remount. Prevent duplicate render loops.

## Risks / Trade-offs

- Lite API and feature coverage may not reproduce every Babylon.js subsystem.
  Compare against the current app and test visuals, physics and input; do not
  silently omit a feature if parity is blocked.
- Lite compat 1.48.0 throws for `DefaultRenderingPipeline` and FXAA, and its
  hardware-scaling setter does not resize the render buffer. Preserving those
  behaviors requires native frame-graph work or a user-approved alternative.
- WebGPU-only narrows device support and needs a secure context. Keep local
  testing on HTTP and use the project's documented Android Chrome flag when
  needed; show the unsupported state when WebGPU is unavailable.
- Template layout and overlay controls can collide on small screens. Test both
  orientations, touch interactions and safe areas on actual devices.
- Release size is the total packaged artifact, not measured network transfer.
  Verify it includes the final Lite, React and asset files in the release.

## Migration Plan

Record a baseline, integrate the current template and Lite, port the game and
React UI, then run focused automated checks and browser comparisons. Run Vite
for the user's PC and phone playtest and keep the work uncommitted until the
user has reviewed the complete result. Preserve unrelated working-tree changes;
rollback remains possible by reverting only the eventual migration changes.
