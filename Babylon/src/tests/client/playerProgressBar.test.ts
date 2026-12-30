import { beforeEach, describe, expect, it, vi } from 'vitest'

const mocks = vi.hoisted(() => {
  const context = {
    arc: vi.fn(),
    beginPath: vi.fn(),
    clearRect: vi.fn(),
    stroke: vi.fn(),
    lineWidth: 0,
    strokeStyle: ''
  }
  return { context }
})

vi.mock('@babylonjs/core', () => {
  class DynamicTexture {
    hasAlpha = false
    getContext() { return mocks.context }
    update() {}
    dispose() {}
  }
  class StandardMaterial {
    diffuseTexture: unknown
    diffuseColor: unknown
    alphaCutOff = 0
    useAlphaFromDiffuseTexture = false
    disableLighting = false
    backFaceCulling = true
    alpha = 1
    dispose() {}
  }
  class TransformNode {
    static BILLBOARDMODE_ALL = 7
  }
  return {
    Color3: { White: () => 'white' },
    DynamicTexture,
    MeshBuilder: {
      CreatePlane: () => ({ position: {}, dispose() {} })
    },
    StandardMaterial,
    TransformNode
  }
})

import { PlayerProgressBar } from
  '../../client/scripts/view/3d/playerProgressBar'
import type { Scene, TransformNode } from '@babylonjs/core'

describe('player progress bar', () => {
  beforeEach(() => vi.clearAllMocks())

  it('draws the work range as an unlit, colored circular arc', () => {
    const scene = {
      onBeforeRenderObservable: {
        add: () => ({}),
        remove: () => true
      }
    } as unknown as Scene
    const bar = new PlayerProgressBar(scene, {} as TransformNode, {
      backgroundColor: '#302a26',
      endValue: 20,
      progressColor: '#f5b642',
      startValue: 10
    })
    const material = (bar as any).material
    expect(material.diffuseTexture).toBe((bar as any).texture)
    expect(material.diffuseColor).toBe('white')
    expect(material.alphaCutOff).toBeGreaterThan(0)

    for (const [value, fraction] of [[10, 0], [15, 0.5], [20, 1]]) {
      mocks.context.arc.mockClear()
      bar.setValue(value)
      const arc = mocks.context.arc.mock.calls[1]
      expect(arc[3]).toBeCloseTo(-Math.PI / 2)
      expect(arc[4]).toBeCloseTo(-Math.PI / 2 + 2 * Math.PI * fraction)
    }
    bar.dispose()
  })
})
