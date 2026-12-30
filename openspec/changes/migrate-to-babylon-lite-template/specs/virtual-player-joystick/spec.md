## MODIFIED Requirements

### Requirement: Permanent gameplay UI remains within visible bounds

The production HUD, joystick, actions, and completion prompt SHALL remain
inside the template viewport and its safe area across layout changes.

#### Scenario: Completion prompt is shown after a resize

- **WHEN** the viewport changes and the completion prompt appears
- **THEN** the prompt and gameplay controls remain visible and reachable

#### Scenario: Visible bounds change repeatedly

- **WHEN** the viewport changes repeatedly
- **THEN** controls are laid out from current bounds without cumulative drift


#### Scenario: Portrait fullscreen crops the canvas

- **WHEN** portrait fullscreen makes the canvas wider than the visible viewport
- **THEN** the template fits the viewport and keeps gameplay controls visible

#### Scenario: Completion prompt is shown in a cropped viewport

- **WHEN** gameplay displays the completion prompt after a viewport change
- **THEN** the template fits the viewport and keeps gameplay controls visible

### Requirement: Joystick movement follows the visible game world

Joystick directions SHALL follow the corresponding screen direction, including
diagonal angles, as the camera orbits.

#### Scenario: Twelve o'clock movement

- **WHEN** the joystick is held at twelve o'clock
- **THEN** the player moves toward the top of the screen

#### Scenario: Cardinal clock directions

- **WHEN** the joystick is held at three, six, or nine o'clock
- **THEN** movement appears respectively right, down, or left on screen

#### Scenario: Camera orientation changes

- **WHEN** the camera orbits and the joystick direction is repeated
- **THEN** the player moves in the same direction on screen

#### Scenario: Lower-right diagonal movement

- **WHEN** the player holds the joystick exactly toward the lower right
- **THEN** the player's screen-space movement follows that diagonal


### Requirement: Keyboard movement matches joystick directions

Keyboard movement SHALL remain world-relative while joystick movement follows
the screen; displaced joystick input takes precedence.

#### Scenario: Keyboard-only movement

- **WHEN** the joystick is centered and a movement key is held
- **THEN** the key moves the player along its configured world direction

#### Scenario: Joystick is active with a held key

- **WHEN** the joystick is displaced while a movement key is held
- **THEN** the joystick controls player direction

#### Scenario: Joystick is released with a held key

- **WHEN** the joystick is released while a movement key remains held
- **THEN** keyboard movement resumes without another press


### Requirement: Joystick works with both rendering backends

The React joystick SHALL work with the Babylon Lite WebGPU game.

#### Scenario: WebGPU rendering

- **WHEN** the game is running with WebGPU
- **THEN** the joystick remains visible and moves the player as specified

#### Scenario: WebGL fallback rendering

- **WHEN** WebGPU is unavailable
- **THEN** the shell reports that WebGPU is required without starting WebGL

