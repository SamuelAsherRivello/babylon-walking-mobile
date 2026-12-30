## MODIFIED Requirements

### Requirement: Debug HUD is initially visible

Template diagnostics SHALL follow the template's default and stored HUD
visibility settings instead of presenting the legacy debug panels.

#### Scenario: First visit

- **WHEN** no stored HUD preference exists
- **THEN** template diagnostics use the template's default visibility


#### Scenario: First visit on mobile

- **WHEN** the user uses the template HUD visibility control
- **THEN** template diagnostics toggle without hiding the gameplay HUD

#### Scenario: First visit on desktop

- **WHEN** the user uses the template HUD visibility control
- **THEN** template diagnostics toggle without hiding the gameplay HUD

### Requirement: Three-finger tap toggles mobile mode

Template controls SHALL provide touch-accessible diagnostic visibility.
The legacy three-finger mobile-mode profile SHALL NOT be required.

#### Scenario: Toggle diagnostics on touch

- **WHEN** a user activates the template HUD visibility control by touch
- **THEN** diagnostic visibility changes without affecting gameplay HUD


#### Scenario: Enable mobile mode

- **WHEN** the user uses the template HUD visibility control
- **THEN** template diagnostics toggle without hiding the gameplay HUD

#### Scenario: Disable mobile mode

- **WHEN** the user uses the template HUD visibility control
- **THEN** template diagnostics toggle without hiding the gameplay HUD

#### Scenario: One gesture produces one toggle

- **WHEN** the user uses the template HUD visibility control
- **THEN** template diagnostics toggle without hiding the gameplay HUD

#### Scenario: Ordinary gameplay touch continues

- **WHEN** the user uses the template HUD visibility control
- **THEN** template diagnostics toggle without hiding the gameplay HUD

### Requirement: Mobile mode is persisted

The template SHALL persist its HUD visibility preference as it normally does.

#### Scenario: Visibility survives reload

- **WHEN** the user changes HUD visibility and reloads with storage available
- **THEN** the stored template visibility is restored

#### Scenario: Storage is unavailable

- **WHEN** browser storage is unavailable
- **THEN** visibility remains usable for the current session


#### Scenario: Mobile mode survives restart

- **WHEN** the user uses the template HUD visibility control
- **THEN** template diagnostics toggle without hiding the gameplay HUD

#### Scenario: Normal defaults survive restart

- **WHEN** the user uses the template HUD visibility control
- **THEN** template diagnostics toggle without hiding the gameplay HUD

### Requirement: Mobile Debug Input advertises the mobile gesture

The interface SHALL present template diagnostic controls and their actual
shortcuts without displaying the legacy debug input panels.

#### Scenario: Diagnostic controls are shown

- **WHEN** template diagnostic controls are visible
- **THEN** their labels describe the controls that actually work


#### Scenario: Guidance is visible

- **WHEN** the user uses the template HUD visibility control
- **THEN** template diagnostics toggle without hiding the gameplay HUD

### Requirement: Rendering backend does not change gesture behavior

Template diagnostic controls SHALL work while the WebGPU game is running.

#### Scenario: WebGPU is active

- **WHEN** the user toggles diagnostics while WebGPU is active
- **THEN** the requested visibility change is applied

#### Scenario: WebGL fallback is active

- **WHEN** WebGPU is unavailable
- **THEN** the shell reports that WebGPU is required without starting WebGL

