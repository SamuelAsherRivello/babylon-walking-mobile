## MODIFIED Requirements

### Requirement: Full-height portrait frame

The game SHALL use the template's fitted viewport and aspect-ratio presets,
defaulting to portrait with an available landscape selection.

#### Scenario: First visit

- **WHEN** no orientation preference exists
- **THEN** the viewport uses the template portrait preset
- **AND** its supported ratio range is 9:20 through 10:16

#### Scenario: Landscape selected

- **WHEN** the player selects landscape
- **THEN** the viewport uses the template landscape preset
- **AND** its supported ratio range is 16:10 through 20:9


#### Scenario: Wide browser viewport

- **WHEN** the browser is wider than the full-height 9:16 game frame
- **THEN** the template fits the viewport and keeps gameplay controls visible

#### Scenario: Narrow browser viewport

- **WHEN** the browser is narrower than the full-height 9:16 game frame
- **THEN** the template fits the viewport and keeps gameplay controls visible

### Requirement: Centered horizontal presentation

The viewport SHALL use the template's centered fitting and gutters without
stretching or creating unintended page scrolling.

#### Scenario: Available space exceeds the viewport

- **WHEN** the browser surface is outside the selected ratio range
- **THEN** the viewport remains centered with template gutters

#### Scenario: Inspector visibility changes

- **WHEN** development tools open or close
- **THEN** the viewport remains correctly centered and usable


#### Scenario: Narrow viewport crops both sides

- **WHEN** the full-height game frame is wider than the browser
- **THEN** the template fits the viewport and keeps gameplay controls visible

#### Scenario: Wide viewport centers the frame

- **WHEN** the full-height game frame is narrower than the browser
- **THEN** the template fits the viewport and keeps gameplay controls visible

### Requirement: Responsive render dimensions

The game SHALL recalculate its fitted viewport and render dimensions on
resize, orientation, fullscreen, browser chrome, or device-pixel-ratio changes.

#### Scenario: Browser dimensions change

- **WHEN** the browser is resized or its orientation changes
- **THEN** the viewport and rendered scene update without stretching

#### Scenario: Fullscreen or mobile browser chrome changes

- **WHEN** fullscreen state or mobile browser chrome changes the viewport
- **THEN** the viewport and scene update to the available surface


### Requirement: Visible temporary debug overlays

Template diagnostics SHALL remain readable and reachable within the viewport.

#### Scenario: Small viewport

- **WHEN** diagnostics are enabled on a small viewport
- **THEN** their controls remain visible and reachable


#### Scenario: Debug overlay on a cropped frame

- **WHEN** the user uses the template HUD visibility control
- **THEN** template diagnostics toggle without hiding the gameplay HUD

## ADDED Requirements

### Requirement: Orientation preference persists

The template orientation control SHALL persist the user's selection locally.

#### Scenario: Returning visitor

- **WHEN** the user selects landscape and reloads
- **THEN** the template restores landscape if storage is available
