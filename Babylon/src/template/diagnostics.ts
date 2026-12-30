import type {
  RenderResolutionSnapshot
} from '../client/scripts/model/renderUpscaling'

export type GameDiagnostics = {
  fps?: number
  targetFPS?: number
  resolution?: RenderResolutionSnapshot
}

export const diagnosticsEvent = 'babylon-game-diagnostics'
export const toggleDiagnosticsEvent = 'babylon-toggle-diagnostics'

export class TemplateDiagnostics {
  private visible = true
  private state: GameDiagnostics = {}

  public toggle(): boolean {
    this.visible = !this.visible
    window.dispatchEvent(new Event(toggleDiagnosticsEvent))
    return this.visible
  }

  public setVisible(visible: boolean): void { this.visible = visible }
  public setShortcuts(_shortcuts: string[]): void {}
  public setConfig(): void {}

  public setRenderingResolution(resolution: RenderResolutionSnapshot): void {
    this.update({ resolution })
  }

  public setFPS(fps: number): void { this.update({ fps }) }
  public setTargetFPS(targetFPS: number): void { this.update({ targetFPS }) }

  private update(update: Partial<GameDiagnostics>): void {
    this.state = { ...this.state, ...update }
    window.dispatchEvent(new CustomEvent(diagnosticsEvent, {
      detail: this.state
    }))
  }
}
