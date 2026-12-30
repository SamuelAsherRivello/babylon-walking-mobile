## MODIFIED Requirements

### Requirement: Resilient rendering-backend selection

The game SHALL use Babylon Lite with WebGPU and SHALL NOT start a WebGL
fallback. The shell SHALL report unavailable or failed WebGPU startup clearly.

#### Scenario: WebGPU initializes successfully

- **WHEN** WebGPU initializes successfully
- **THEN** the game renders with Babylon Lite and reports WebGPU

#### Scenario: WebGPU is unavailable

- **WHEN** WebGPU is unavailable
- **THEN** the shell displays an understandable unsupported message
- **AND** no WebGL renderer starts

#### Scenario: WebGPU initialization fails

- **WHEN** WebGPU initialization fails
- **THEN** partial resources are disposed
- **AND** the shell remains usable and shows an error


### Requirement: Observable rendering diagnostics

The template diagnostics SHALL report available rendering information without
changing gameplay cadence or obstructing gameplay controls.

#### Scenario: Browser viewport changes

- **WHEN** the viewport or fullscreen state changes
- **THEN** displayed render dimensions update to match the active renderer

#### Scenario: Inspector visibility changes

- **WHEN** supported developer inspection is opened or closed
- **THEN** the viewport and simulation remain correctly managed

