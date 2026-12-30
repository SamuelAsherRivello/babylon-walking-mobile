## MODIFIED Requirements

### Requirement: Persistent upscaling preference

The selected upscaling mode SHALL persist through the template settings
storage and recover safely from absent or invalid values.

#### Scenario: Saved mode is valid

- **WHEN** the game starts with a saved supported mode
- **THEN** that mode is restored before settled gameplay

#### Scenario: Saved mode is invalid

- **WHEN** the stored value is invalid
- **THEN** the game uses Off

#### Scenario: Player resets settings

- **WHEN** the player resets rendering settings
- **THEN** upscaling returns to Off


#### Scenario: Player resets debug defaults

- **WHEN** the player activates Reset to Defaults
- **THEN** the template shows the selected mode and matching resolutions

#### Scenario: Player toggles mobile debug mode

- **WHEN** the player toggles mobile debug mode after selecting upscaling
- **THEN** the template shows the selected mode and matching resolutions

### Requirement: Rendering diagnostics distinguish resolutions

Template diagnostics SHALL expose display and render resolution, the current
upscaling mode, measured FPS, and selected target FPS.

#### Scenario: Upscaling is active

- **WHEN** the user views diagnostics while upscaling is active
- **THEN** the active mode and both resolutions are distinguishable


#### Scenario: Upscaling is off

- **WHEN** the Rendering panel is visible in `Off` mode
- **THEN** diagnostics show matching display and render resolutions

### Requirement: Resize and backend consistency

Upscaling SHALL preserve the selected scale and template viewport geometry
across WebGPU startup, resize, orientation, and fullscreen changes.

#### Scenario: Viewport changes while upscaling is active

- **WHEN** the viewport changes with upscaling active
- **THEN** render dimensions are recalculated at the selected scale
- **AND** gameplay HUD and touch controls remain correctly placed

#### Scenario: WebGL fallback is selected

- **WHEN** WebGPU is unavailable
- **THEN** the shell reports that WebGPU is required without starting WebGL

## ADDED Requirements

### Requirement: Template render scale control

The template renderer readout SHALL display the active render resolution and
scale. Pressing R or activating its scale control SHALL cycle native, double,
quarter, half, and native resolution, preserving the choice across reloads.

#### Scenario: Scale changes from native

- **WHEN** the player presses R at native scale
- **THEN** the renderer targets twice the native resolution per dimension
- **AND** the readout displays the actual render scale and resolution

#### Scenario: Scale cycles through all presets

- **WHEN** the player repeatedly activates the scale control
- **THEN** the scale cycles through 2, 0.25, 0.5, and 1 times native

#### Scenario: Render target exceeds the device limit

- **WHEN** the requested double scale exceeds the device texture limit
- **THEN** both dimensions are capped proportionally
- **AND** the readout reports the actual applied scale

#### Scenario: Saved scale is restored

- **WHEN** the user reloads with a saved render scale
- **THEN** the renderer restores that scale when browser storage is available

