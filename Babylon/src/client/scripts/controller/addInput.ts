import type { Scene } from '@babylonjs/core'

// addInput.ts - Handles mouse click input and keyboard shortcuts.

type InputActions = {
  onClick?: () => void
  onFullscreen?: () => Promise<void> | void
  onHud?: () => void
  onInspector?: (inspectorOpen: boolean) => void
  onAntialiasing?: () => void
  onUpscaling?: () => void
  onRenderScale?: () => void
  onFramerate?: () => void
  onGrid?: () => void
  onRestart?: () => void
  onResetDefaults?: () => void
}

type InputOptions = {
  initialInspectorOpen?: boolean
}

export function addInput(
  canvas: HTMLCanvasElement,
  _scene: Scene,
  actions: InputActions = {},
  _options: InputOptions = {}
) {
  const handleCanvasClick = (event: MouseEvent) => {
    const rect = canvas.getBoundingClientRect()
    const x = event.clientX - rect.left
    const y = event.clientY - rect.top

    console.log(`Clicked at: (${x}, ${y})`)
    actions.onClick?.()
  }
  canvas.addEventListener('click', handleCanvasClick)

  const cycleRenderScale = () => {
    actions.onRenderScale?.()
  }
  window.addEventListener('cycle-render-scale', cycleRenderScale)

  const handleKeyDown = async ({ code, key }: KeyboardEvent) => {
    const shortcut = code === 'KeyF' ? 'f' : key.toLowerCase()

    if (shortcut === 'f') {
      try {
        await actions.onFullscreen?.()
      } catch (error) {
        console.error('[addInput.ts] Fullscreen toggle failed:', error)
      }
    }

    if (shortcut === '1') {
      actions.onHud?.()
    }

    if (shortcut === '3') {
      actions.onAntialiasing?.()
    }

    if (shortcut === '4') {
      actions.onUpscaling?.()
    }

    if (shortcut === '5') {
      actions.onFramerate?.()
    }

    if (shortcut === '6') {
      actions.onGrid?.()
    }

    if (shortcut === '7') {
      actions.onResetDefaults?.()
      actions.onInspector?.(false)
    }

    if (shortcut === '8') {
      actions.onRestart?.()
    }

  }
  window.addEventListener('keydown', handleKeyDown)

  return {
    dispose: () => {
      canvas.removeEventListener('click', handleCanvasClick)
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('cycle-render-scale', cycleRenderScale)
    },
    setInspectorOpen: async (_inspectorOpen: boolean) => {
      actions.onInspector?.(false)
    }
  }
}
