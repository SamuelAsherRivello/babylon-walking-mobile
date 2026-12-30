import { Color3, type Scene, type StandardMaterial } from '@babylonjs/core'
import { describe, expect, it } from 'vitest'
import { WorkManager } from '../../client/scripts/model/workManager'
import { PlayerStateEffects } from
  '../../client/scripts/view/3d/playerStateEffects'

describe('player state effects', () => {
  it('updates copied material colors and removes its render observer', () => {
    let color = new Color3(0.4, 0.5, 0.6)
    let callback: (() => void) | undefined
    const scene = {
      onBeforeRenderObservable: {
        add: (listener: () => void) => { callback = listener; return listener },
        remove: (listener: () => void) => {
          if (callback === listener) callback = undefined
          return true
        }
      },
      getEngine: () => ({ getDeltaTime: () => 100 })
    } as unknown as Scene
    const material = {
      get diffuseColor() { return color.clone() },
      set diffuseColor(value: Color3) { color = value.clone() }
    } as StandardMaterial
    const work = new WorkManager()
    const effects = new PlayerStateEffects(scene, material, work)

    work.start('apple', { startValue: 0, endValue: 1, rate: 1 })
    work.update('apple', 1, true)
    expect(color.asArray()).toEqual([0, 0, 0])
    effects.dispose()
    expect(color.asArray()).toEqual([0.4, 0.5, 0.6])
    expect(callback).toBeUndefined()
    work.dispose()
  })
})
