import { describe, expect, it, vi } from 'vitest'

import {
  createRenderingEngine,
  type DisposableRenderingEngine,
  type InitializableRenderingEngine,
} from '../../client/scripts/view/3d/renderingEngineFactory'

class FakeEngine implements DisposableRenderingEngine {
  public disposed = false

  public dispose(): void {
    this.disposed = true
  }
}

class FakeWebGPUEngine extends FakeEngine
  implements InitializableRenderingEngine {
  public constructor(private readonly initializationError?: Error) {
    super()
  }

  public async initAsync(): Promise<void> {
    if (this.initializationError !== undefined) {
      throw this.initializationError
    }
  }
}

describe('createRenderingEngine', () => {
  it('uses WebGPU when initialization succeeds', async () => {
    const webGPUEngine = new FakeWebGPUEngine()
    const createWebGPU = vi.fn(() => webGPUEngine)

    const result = await createRenderingEngine(true, {
      createWebGPU,
    })

    expect(result).toEqual({
      engine: webGPUEngine,
      renderingType: 'WebGPU',
    })
    expect(createWebGPU).toHaveBeenCalledOnce()
  })

  it('reports when WebGPU is unavailable', async () => {
    const createWebGPU = vi.fn(() => new FakeWebGPUEngine())

    const result = await createRenderingEngine(false, {
      createWebGPU,
    })

    expect(result).toEqual({
      engine: undefined,
      fallbackReason: 'unavailable',
    })
    expect(createWebGPU).not.toHaveBeenCalled()
  })

  it('disposes a failed WebGPU engine and warns once', async () => {
    const error = new Error('WebGPU initialization failed')
    const failedEngine = new FakeWebGPUEngine(error)
    const warn = vi.fn()

    const result = await createRenderingEngine(true, {
      createWebGPU: () => failedEngine,
      warn,
    })

    expect(failedEngine.disposed).toBe(true)
    expect(warn).toHaveBeenCalledOnce()
    expect(warn).toHaveBeenCalledWith(error)
    expect(result).toEqual({
      engine: undefined,
      fallbackReason: 'initialization-failed',
    })
  })
})
