## MODIFIED Requirements

### Requirement: Portrait mobile screen coverage

Mobile presentation SHALL use the template's fitted viewport and fullscreen
behavior rather than cropping the game to cover the entire screen.

#### Scenario: Narrow portrait screen

- **WHEN** a portrait mobile viewport is outside the supported ratio range
- **THEN** the game fits within the available surface without distortion
- **AND** the template supplies any remaining gutters

#### Scenario: Wider portrait screen

- **WHEN** the portrait viewport fits within the template ratio range
- **THEN** the game occupies the available fitted viewport

#### Scenario: Successful mobile fullscreen entry

- **WHEN** the browser enters fullscreen
- **THEN** the template fullscreen layout fits the game to the surface


### Requirement: Mobile viewport offset response

The shell SHALL realign the viewport when browser chrome, fullscreen,
orientation, or safe-area geometry changes.

#### Scenario: Mobile browser chrome changes

- **WHEN** browser chrome changes the drawable viewport
- **THEN** the game and React overlays fit the updated viewport

#### Scenario: Portrait orientation is restored

- **WHEN** the device returns to portrait
- **THEN** no stale offsets or unintended page scrolling remain

#### Scenario: Reserved operating-system region remains

- **WHEN** the system reserves part of the display
- **THEN** interactive controls remain in the safe drawable area


### Requirement: Visible safe gameplay interface

The production HUD and virtual controls SHALL remain inside the visible safe
viewport and respond to resize without changing touch behavior.

#### Scenario: Device has safe-area insets

- **WHEN** a cutout or system gesture area creates safe-area insets
- **THEN** HUD and controls remain visible and touchable

#### Scenario: Viewport changes during touch input

- **WHEN** the viewport changes during a touch gesture
- **THEN** the controller adopts the new safe layout without stuck input


#### Scenario: Scene is horizontally cropped

- **WHEN** portrait cover presentation crops the left and right scene edges
- **THEN** the template fits the viewport and keeps gameplay controls visible

### Requirement: Unchanged desktop presentation

Desktop presentation SHALL use the same template viewport and orientation
settings as mobile, with gutters where appropriate.

#### Scenario: Desktop window is resized

- **WHEN** the window changes size or enters fullscreen
- **THEN** the game and HUD remain aligned in the fitted viewport

