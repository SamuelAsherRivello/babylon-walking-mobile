## Purpose

Provide the template application shell around the existing interactive game.

## ADDED Requirements

### Requirement: Template shell surrounds the game

The game SHALL use the latest template shell, including its corner panels,
settings, diagnostics, gutters, and fullscreen behavior, with the game as
its content. The legacy debug HUD SHALL NOT be displayed.

#### Scenario: Game starts

- **WHEN** the application loads
- **THEN** the template shell surrounds the game viewport
- **AND** template controls and diagnostics are available

### Requirement: React screen interface preserves gameplay

The production HUD and virtual controls SHALL be React overlays within the
game viewport. They SHALL preserve existing content, one-line labels,
interactions, safe-area placement, and visibility independent of diagnostics.

#### Scenario: Diagnostics are hidden

- **WHEN** the user hides the template HUD
- **THEN** the gameplay HUD and touch controls remain visible and usable

### Requirement: Release artifact size remains visible

The production HUD SHALL display the published artifact size beside the
release version using the existing metadata and formatting behavior.

#### Scenario: Release metadata is available

- **WHEN** a published build supplies valid size metadata
- **THEN** its HUD displays the version and size on one line

### Requirement: Dialogs pause gameplay

The game SHALL pause simulation and gameplay input while any template dialog
is open and resume after all dialogs close without a catch-up jump.

#### Scenario: Settings are opened and closed

- **WHEN** a user opens settings during gameplay
- **THEN** the game pauses until all dialogs close
- **AND** gameplay resumes without applying the paused interval

### Requirement: Existing world-space progress visual remains

The existing player-attached progress visual SHALL retain its appearance and
behavior through the renderer transition.

#### Scenario: Player moves while progress is visible

- **WHEN** the existing progress visual is active and the player moves
- **THEN** the visual follows the player and remains camera-facing
