import {
  addTask,
  createBloomPostProcessTask,
  createCustomPostProcessTask,
  createImageProcessingTask,
  createRenderTarget,
  createRenderTask,
  disposeRenderTarget,
  removeTask,
  type FrameGraph,
  type SceneContext,
  type Task
} from '@babylonjs/lite'
import type { Scene } from '@babylonjs/core'
import { fxaaShader } from './fxaaShader'

type CompatScene = {
  _lite: SceneContext & { _frameGraph: FrameGraph }
}

export function addPostProcess(scene: Scene, antialias: boolean) {
  const lite = (scene as unknown as CompatScene)._lite
  const surface = lite.surface
  const graph = lite._frameGraph
  const defaultTask = lite.defaultRenderTask
  let tasks: Task[] = []
  let enabled = antialias

  if (!defaultTask) throw new Error('Lite scene has no render task')
  removeTask(lite, defaultTask)
  defaultTask.dispose()
  lite.imageProcessing.toneMappingEnabled = true
  // PBR normally encodes display gamma in its material shader. Cancel that
  // encoding so the shared image-processing pass receives linear color.
  lite.imageProcessing.toneMapping = {
    id: 'linear-before-post-processing',
    helpersWGSL: '',
    callWGSL: 'color=pow(max(color,vec3f(0.0)),vec3f(2.2));'
  }
  lite.imageProcessing.exposure = 1
  lite.imageProcessing.contrast = 1

  const configure = (useFxaa: boolean): void => {
    for (const task of [...tasks].reverse()) {
      removeTask(lite, task)
      task.dispose()
    }

    const color = createRenderTarget({
      lbl: 'game-color',
      format: 'rgba16float',
      samples: 1,
      size: surface
    })
    const renderTarget = createRenderTarget({
      lbl: 'game-msaa',
      format: 'rgba16float',
      dFormat: 'depth24plus-stencil8',
      samples: 4,
      size: surface
    })
    const render = createRenderTask({
      name: 'game-scene',
      rt: renderTarget,
      rst: color
    }, surface.engine, lite)
    const bloomOutput = createRenderTarget({
      lbl: 'game-bloom-output',
      format: 'rgba16float',
      samples: 1,
      size: surface
    })
    const bloom = createBloomPostProcessTask({
      name: 'game-bloom',
      sourceTexture: color,
      targetTexture: bloomOutput,
      threshold: 0.2,
      weight: 0.1,
      kernel: 64,
      bloomScale: 0.5
    }, surface.engine, lite)
    const disposeBloom = bloom.dispose.bind(bloom)
    bloom.dispose = () => {
      disposeBloom()
      disposeRenderTarget(bloomOutput)
    }
    const fxaa = useFxaa ? createCustomPostProcessTask({
      name: 'game-fxaa',
      sourceTexture: bloomOutput,
      fragmentWGSL: fxaaShader
    }, surface.engine, lite) : undefined
    const image = createImageProcessingTask({
      name: 'game-image-processing',
      source: fxaa ? () => fxaa.outputTexture : bloomOutput
    }, surface.engine, lite)
    tasks = fxaa ? [render, bloom, fxaa, image] : [render, bloom, image]
    for (const task of tasks) addTask(lite, task)
  }

  configure(enabled)
  return {
    setRenderingEnabled(value: boolean): void {
      if (tasks[0]) tasks[0].executionEnabled = value
    },
    get fxaaEnabled(): boolean { return enabled },
    set fxaaEnabled(value: boolean) {
      if (value === enabled) return
      enabled = value
      configure(value)
      graph.build()
    }
  }
}
