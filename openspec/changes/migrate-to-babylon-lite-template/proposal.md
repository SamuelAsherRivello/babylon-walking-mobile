## Why

Move the game onto the current repository template and Babylon Lite while
retaining the game's established content and behavior. The resulting project
should feel like the game was built directly on the template.

## What Changes

- Use the latest template as the application foundation, including its React
  shell, corner panels, settings, diagnostics, and responsive viewport.
- Replace Babylon.js scene rendering with Babylon Lite on WebGPU only.
  **BREAKING**: WebGL fallback is removed; unsupported startup shows a clear
  message while the shell remains available.
- Default to portrait, offer landscape using the template's toggle, and
  persist the user's selection as the template does.
- Replace the legacy debug HUD with the template's diagnostics. Render the
  screen-space production HUD and touch controls in React; preserve their
  behavior and the published artifact size next to the release version.
- Preserve the existing world-space player progress visual using Lite scene
  primitives if supported, without changing either in-progress proposal.
- Use fixed world-relative keyboard movement and screen-relative joystick
  movement. Retain other game behavior except as stated here.
- Pause game simulation and input while template dialogs are open.
- Deliver a complete local playtest for user review before any commit.

## Capabilities

### New Capabilities

- `template-game-shell`: Template shell, React HUD, dialog and input policy.

### Modified Capabilities

- `portrait-game-viewport`: Template aspect ranges and orientation selection.
- `mobile-fullscreen-cover`: Template viewport fitting and safe mobile UI.
- `render-performance-foundations`: Lite WebGPU-only backend and diagnostics.
- `runtime-keyboard-controls`: World-relative movement and shell shortcuts.
- `virtual-player-joystick`: Screen-relative React touch input and WebGPU.
- `configurable-virtual-controller`: React controls and WebGPU-only operation.
- `debug-hud-touch-toggle`: Replace legacy debug HUD with template controls.
- `render-upscaling-controls`: Reconcile controls and diagnostics with Lite.
- `resolution-debug-grid`: Integrate the grid with the new diagnostics.

## Impact

Desktop and mobile browsers use the same template shell, with portrait and
landscape layouts and touch-safe controls. WebGPU-capable browsers run Lite;
WebGL-only browsers no longer run the game. The 3D scene, camera, physics,
UI, input, release pipeline, tests, and documentation require migration.

Babylon Lite is required to replace the existing renderer; React and React DOM
are needed for the requested template shell and screen UI. Template build
dependencies are needed where its integration requires them. Existing Havok
is retained as applicable. Evaluate Lite compatibility and pinned package
versions before selecting exact dependencies. The user requested these changes
and authorized the template and Lite dependencies.

The existing work-manager and player-progress-bar proposals and their
outstanding tasks are out of scope; preserve their current delivered behavior.
This change does not edit those proposals or mark their pending tasks complete.
