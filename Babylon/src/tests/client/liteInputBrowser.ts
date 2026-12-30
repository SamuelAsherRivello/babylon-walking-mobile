import {
  ArcRotateCamera,
  Matrix,
  Scene,
  TransformNode,
  Vector2,
  Vector3,
  WebGPUEngine
} from '@babylonjs/core'
import { RuntimeInputController } from
  '../../client/scripts/controller/runtimeInput'

function key(target: EventTarget, type: string, code: string): void {
  const event = new Event(type, { cancelable: true })
  Object.defineProperty(event, 'code', { value: code })
  target.dispatchEvent(event)
}

export async function verifyLiteInput(): Promise<{
  keyboardMinimumDot: number
  joystickMinimumDot: number
}> {
  const canvas = document.createElement('canvas')
  canvas.width = 640
  canvas.height = 480
  const engine = new WebGPUEngine(canvas)
  await engine.initAsync()
  const scene = new Scene(engine)
  const player = new TransformNode('input-test-player', scene)
  const camera = new ArcRotateCamera(
    'input-test-camera', 0, Math.PI / 3, 10, Vector3.Zero(), scene
  )
  const target = new EventTarget()
  const controller = new RuntimeInputController(player, camera, target)
  const cases: Array<[string, Vector2]> = [
    ['KeyW', new Vector2(0, 1)],
    ['KeyS', new Vector2(0, -1)],
    ['KeyA', new Vector2(-1, 0)],
    ['KeyD', new Vector2(1, 0)]
  ]
  let keyboardMinimumDot = 1
  let joystickMinimumDot = 1
  try {
    for (const angle of [0, Math.PI / 2, Math.PI]) {
      camera.alpha = angle
      for (const [code, expected] of cases) {
        controller.setEnabled(false)
        controller.setEnabled(true)
        player.position.set(0, 0, 0)
        key(target, 'keydown', code)
        controller.update(0.02)
        key(target, 'keyup', code)
        const direction = new Vector2(
          player.position.x, player.position.z
        ).normalize()
        keyboardMinimumDot = Math.min(
          keyboardMinimumDot, Vector2.Dot(direction, expected)
        )
      }

      for (const expected of [
        new Vector2(0, 1),
        new Vector2(1, 0),
        new Vector2(0, -1),
        new Vector2(-1, 0),
        new Vector2(1, -1).normalize()
      ]) {
        controller.setEnabled(false)
        controller.setEnabled(true)
        player.position.set(0, 0, 0)
        camera.setTarget(player.position)
        const transform = camera.getViewMatrix(true).multiply(
          camera.getProjectionMatrix(true)
        )
        const viewport = camera.viewport.toGlobal(640, 480)
        const project = (position: Vector3) => Vector3.Project(
          position, Matrix.Identity(), transform, viewport
        )
        const before = project(player.position)
        controller.setPlayerAnalogInput(expected)
        controller.update(0.02)
        const after = project(player.position)
        const actual = new Vector2(
          after.x - before.x, before.y - after.y
        ).normalize()
        joystickMinimumDot = Math.min(
          joystickMinimumDot, Vector2.Dot(actual, expected)
        )
      }
    }
  } finally {
    controller.dispose()
    scene.dispose()
    engine.dispose()
  }
  return { keyboardMinimumDot, joystickMinimumDot }
}
