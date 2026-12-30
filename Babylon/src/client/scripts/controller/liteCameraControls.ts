import {
  attachControl,
  type ArcRotateCamera as LiteCamera,
  type SceneContext
} from '@babylonjs/lite'
import type { ArcRotateCamera, Scene } from '@babylonjs/core'

export function attachGameCamera(
  camera: ArcRotateCamera,
  scene: Scene,
  canvas: HTMLCanvasElement
): () => void {
  const liteCamera = (camera as unknown as { _lite: LiteCamera })._lite
  const liteScene = (scene as unknown as { _lite: SceneContext })._lite

  return attachControl(liteCamera, canvas, liteScene, {
    keyboard: false,
    shouldHandlePointerDown: event =>
      event.pointerType !== 'mouse' || event.button !== 0
  })
}
