## 1. Baseline and foundation

- [ ] 1.1 Capture the current game's desktop and mobile gameplay, visuals,
  controls and release-size behavior for comparison; record the baseline.
- [x] 1.2 Check the latest template default-branch revision, adopt its shell
  and build foundation, and verify the app installs and builds.
- [x] 1.3 Configure Lite and required React dependencies and update project
  guidance for WebGPU-only behavior; verify the dependency tree and typecheck.

## 2. Scene and rendering

- [x] 2.1 Port startup, scene, camera, lighting, assets and render lifecycle
  to Lite; verify WebGPU rendering and disposal through browser checks.
- [ ] 2.2 Port physics, post-processing and world interactions; compare
  behavior and visuals against the baseline and run focused tests.
- [x] 2.3 Handle missing or failed WebGPU with a usable shell and clear error;
  verify neither case starts WebGL and partial resources are released.
- [x] 2.4 Preserve the existing world-space progress visual with Lite scene
  primitives; verify its rendering and cleanup without modifying prior plans.

## 3. Template and gameplay UI

- [x] 3.1 Integrate template viewport ranges, portrait default, landscape
  toggle and local persistence; test resize, storage and fullscreen behavior.
- [x] 3.2 Recreate the production HUD and touch controller in React; test
  safe areas, non-wrapping labels, multitouch, pointer capture and actions.
- [x] 3.3 Replace the legacy debug HUD with template diagnostics, game-specific
  controls and grid; verify shortcut labels and avoid the C/Jump conflict.
- [x] 3.4 Pause game simulation and input while template dialogs are open;
  test closing the last dialog and clearing held inputs without catch-up.
- [x] 3.5 Preserve release version and artifact-size metadata and formatting;
  test invalid metadata and verify the final packaged artifact byte total.

## 4. Game input and checks

- [x] 4.1 Implement world-relative keyboard and screen-relative joystick input;
  test cardinal and diagonal directions before and after camera orbit.
- [ ] 4.2 Preserve other gameplay, visual and audio behaviors; run focused
  tests and compare the implementation to the recorded baseline.
- [x] 4.3 Run TypeScript, required tests and production build; verify the
  updated documentation, release pipeline and 80-character authored lines.

## 5. Integrated playtest

- [ ] 5.1 Verify the complete game in real desktop and mobile browsers, both
  orientations, fullscreen, resize, WebGPU failure and concurrent touches.
- [x] 5.2 Start Vite with `npm start` from `Babylon`; verify its Local and
  Wi-Fi Network URLs and 0.0.0.0 listening before sharing the phone URL.
- [ ] 5.3 Give the user the complete playable result and incorporate feedback;
  wait for the user's playtest before any commit or publication.
