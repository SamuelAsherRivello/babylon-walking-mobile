## MODIFIED Requirements

### Requirement: Controller works with both rendering backends

The React virtual controller SHALL work with the Babylon Lite WebGPU game.

#### Scenario: WebGPU controller

- **WHEN** the game runs with WebGPU
- **THEN** its movement and action controls work as specified

#### Scenario: WebGL fallback controller

- **WHEN** WebGPU is unavailable
- **THEN** the shell reports that WebGPU is required without starting WebGL

