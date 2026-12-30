import {
  Color3,
  DynamicTexture,
  MeshBuilder,
  StandardMaterial,
  type AbstractMesh,
  type Scene,
  type TransformNode
} from '@babylonjs/core'

export type PlayerProgressBarOptions = {
  backgroundColor: string
  endValue: number
  progressColor: string
  startValue: number
}

export class PlayerProgressBar {
  private static readonly HIDE_DELAY_SECONDS = 0.5
  private static readonly FADE_SECONDS = 0.1
  private readonly root: AbstractMesh
  private readonly texture: DynamicTexture
  private readonly material: StandardMaterial
  private value = 0
  private readonly options: PlayerProgressBarOptions
  private readonly removeFadeObserver: () => void
  private opacity = 0
  private targetOpacity = 0
  private hideDelaySeconds = 0
  private visibilityRequested = false

  public constructor(
    scene: Scene,
    player: TransformNode,
    options: PlayerProgressBarOptions
  ) {
    this.options = options
    this.root = MeshBuilder.CreatePlane(
      'player-progress-bar',
      { size: 1 },
      scene
    )
    this.root.parent = player
    this.root.position.y = 1.5
    this.texture = new DynamicTexture(
      'player-progress-texture',
      { width: 256, height: 256 },
      scene,
      false
    )
    this.texture.hasAlpha = true
    this.material = new StandardMaterial('player-progress-material', scene)
    this.material.diffuseTexture = this.texture
    this.material.diffuseColor = Color3.White()
    this.material.emissiveColor = Color3.White()
    this.material.alphaCutOff = 0.01
    this.material.useAlphaFromDiffuseTexture = true
    this.material.alpha = 0
    this.material.disableLighting = true
    this.material.backFaceCulling = false
    this.root.material = this.material
    this.setValue(options.startValue)
    this.root.isVisible = false
    const fadeObserver = scene.onBeforeRenderObservable.add(() => {
      const cameraPosition = scene.activeCamera?.globalPosition
      if (cameraPosition) {
        const dx = cameraPosition.x - player.position.x
        const dy = cameraPosition.y - player.position.y - this.root.position.y
        const dz = cameraPosition.z - player.position.z
        this.root.rotation.y = Math.atan2(dx, dz) - player.rotation.y
        this.root.rotation.x = -Math.atan2(dy, Math.hypot(dx, dz))
      }
      const deltaSeconds = scene.getEngine().getDeltaTime() / 1000
      if (this.hideDelaySeconds > 0) {
        this.hideDelaySeconds = Math.max(
          0,
          this.hideDelaySeconds - deltaSeconds
        )
        if (this.hideDelaySeconds === 0) {
          this.targetOpacity = 0
        }
      }
      const step = deltaSeconds / PlayerProgressBar.FADE_SECONDS
      const difference = this.targetOpacity - this.opacity
      this.opacity += Math.sign(difference) * Math.min(
        Math.abs(difference),
        step
      )
      this.material.alpha = this.opacity
      if (this.targetOpacity === 0 && this.opacity === 0) {
        this.root.isVisible = false
      }
    })
    this.removeFadeObserver = () => {
      scene.onBeforeRenderObservable.remove(fadeObserver)
    }
  }

  public setValue(value: number): void {
    const range = this.options.endValue - this.options.startValue
    const normalized = Math.max(
      0,
      Math.min(1, (value - this.options.startValue) / range)
    )
    this.value = normalized
    this.draw()
  }

  public setVisible(isVisible: boolean): void {
    if (isVisible === this.visibilityRequested) {
      return
    }
    this.visibilityRequested = isVisible
    this.hideDelaySeconds = isVisible
      ? 0
      : PlayerProgressBar.HIDE_DELAY_SECONDS
    if (isVisible) {
      this.targetOpacity = 1
    }
    this.root.isVisible = true
  }

  public dispose(): void {
    this.removeFadeObserver()
    this.texture.dispose()
    this.material.dispose()
    this.root.dispose()
  }

  private draw(): void {
    const context = this.texture.getContext()
    context.clearRect(0, 0, 256, 256)
    context.lineWidth = 14
    context.strokeStyle = this.options.backgroundColor
    context.beginPath()
    context.arc(128, 128, 98, 0, Math.PI * 2)
    context.stroke()
    context.strokeStyle = this.options.progressColor
    context.beginPath()
    context.arc(
      128, 128, 98, -Math.PI / 2,
      -Math.PI / 2 + Math.PI * 2 * this.value
    )
    context.stroke()
    this.texture.update()
  }
}
