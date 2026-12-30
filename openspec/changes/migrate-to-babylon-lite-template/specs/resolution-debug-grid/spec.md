## MODIFIED Requirements

### Requirement: Debug input toggles the resolution grid

The template diagnostic interface SHALL offer a nonconflicting control to
toggle the existing resolution grid without restarting the game.

#### Scenario: Enable the grid

- **WHEN** the developer activates the grid control while it is hidden
- **THEN** the grid becomes visible over the game

#### Scenario: Disable the grid

- **WHEN** the developer activates the grid control while it is visible
- **THEN** the grid becomes hidden without changing gameplay


#### Scenario: Later inputs remain available

- **WHEN** the user uses the template HUD visibility control
- **THEN** template diagnostics toggle without hiding the gameplay HUD

### Requirement: Grid is non-interactive and backend-independent

The grid SHALL be disabled by default, SHALL NOT capture pointer input, and
SHALL NOT alter gameplay, renderer selection, or render resolution.

#### Scenario: Player interacts through the grid

- **WHEN** the grid is visible and the player uses game controls
- **THEN** gameplay input continues to reach the underlying controls

#### Scenario: WebGPU is active

- **WHEN** the game runs with WebGPU
- **THEN** the diagnostic control toggles the grid

#### Scenario: Rendering backend changes

- **WHEN** WebGPU is unavailable
- **THEN** the shell reports that WebGPU is required without starting WebGL

