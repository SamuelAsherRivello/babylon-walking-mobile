## MODIFIED Requirements

### Requirement: Equivalent player movement bindings

WASD and arrow keys SHALL move on fixed world axes regardless of camera
orientation. The virtual joystick SHALL follow screen-relative directions.

#### Scenario: Cardinal movement

- **WHEN** the user presses right, left, up, or down
- **THEN** movement is respectively +X, -X, +Z, or -Z

#### Scenario: Equivalent keys produce equivalent movement

- **WHEN** the user applies equivalent letter and arrow inputs
- **THEN** both inputs produce equivalent world displacement

#### Scenario: Camera orientation changes

- **WHEN** the camera orbits and the same movement input is used again
- **THEN** the resulting world direction is unchanged


#### Scenario: Player moves left

- **WHEN** the player holds `A` or `ArrowLeft`
- **THEN** the player moves along world negative X

#### Scenario: Player moves right

- **WHEN** the player holds `D` or `ArrowRight`
- **THEN** the player moves along world positive X

#### Scenario: Player moves up

- **WHEN** the player holds `W` or `ArrowUp`
- **THEN** the player moves along world positive Z

#### Scenario: Player moves down

- **WHEN** the player holds `S` or `ArrowDown`
- **THEN** the player moves along world negative Z

### Requirement: Initial world orientation supports view-relative movement

The initial camera and lighting SHALL preserve their existing visual setup;
movement directions SHALL use fixed world axes rather than camera direction.

#### Scenario: Initial player movement

- **WHEN** the user presses left from the initial camera orientation
- **THEN** the player moves toward negative world X

#### Scenario: Initial player lighting

- **WHEN** the world is created
- **THEN** the player remains illuminated and casts its expected shadow


#### Scenario: Player moves toward the left of the view

- **WHEN** the player holds `A` or `ArrowLeft` from the initial camera
  orientation
- **THEN** the player moves toward negative world X

### Requirement: Runtime input guidance reflects active controls

Template diagnostics SHALL describe the actual gameplay and shell shortcuts
without assigning one unmodified key to conflicting actions.

#### Scenario: Gameplay and shell shortcuts

- **WHEN** gameplay is active and the user presses C
- **THEN** Jump activates without opening the template Config dialog
- **AND** the Config dialog remains accessible through its visible control

#### Scenario: Runtime input guidance is displayed

- **WHEN** control guidance is shown
- **THEN** it matches the actual movement, camera, action, and shell bindings

#### Scenario: Runtime input panel is visible

- **WHEN** the debug HUD displays its runtime input section
- **THEN** displayed shortcuts match the active game and shell controls

#### Scenario: Debug shortcuts are displayed

- **WHEN** the debug input labels are displayed
- **THEN** displayed shortcuts match the active game and shell controls

#### Scenario: Runtime controls remain independent

- **WHEN** the numbered debug shortcuts are remapped
- **THEN** displayed shortcuts match the active game and shell controls

