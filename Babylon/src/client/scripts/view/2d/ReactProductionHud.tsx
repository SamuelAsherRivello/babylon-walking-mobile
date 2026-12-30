import { useRef, useState, type PointerEvent } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { Vector2, type Scene } from '@babylonjs/core'
import {
  createInventorySlots,
  formatHudLevelScore,
  type InventorySlots
} from '../../model/productionHudModel'
import type { VirtualControllerOptions } from
  '../../controller/virtualController'
import type { PromptOptions } from './productionHud'
import './reactProductionHud.css'

type HudState = {
  controller?: VirtualControllerOptions
  enabled: boolean
  inventory: InventorySlots
  level: string
  prompt?: PromptOptions
  score: number
  slotCount: number
  version: string
}

function Movement({
  onInput
}: {
  onInput: (direction: Vector2) => void
}) {
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [origin, setOrigin] = useState<{ x: number, y: number } | null>(null)
  const active = useRef<{
    pointerId: number
    x: number
    y: number
    radius: number
  } | null>(null)
  const stick = useRef<HTMLDivElement>(null)
  const update = (event: PointerEvent<HTMLDivElement>) => {
    const gesture = active.current
    if (!gesture || gesture.pointerId !== event.pointerId) return
    let x = (event.clientX - gesture.x) / gesture.radius
    let y = (event.clientY - gesture.y) / gesture.radius
    const length = Math.hypot(x, y)
    if (length > 1) {
      x /= length
      y /= length
    }
    setPosition({ x, y })
    onInput(new Vector2(x, -y))
  }
  const finish = (event: PointerEvent<HTMLDivElement>) => {
    if (active.current?.pointerId !== event.pointerId) return
    active.current = null
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId)
    }
    setOrigin(null)
    setPosition({ x: 0, y: 0 })
    onInput(Vector2.Zero())
  }
  return (
    <div
      className="game-movement-zone"
      onPointerDown={(event) => {
        if (active.current || !stick.current) return
        const rect = event.currentTarget.getBoundingClientRect()
        const radius = stick.current.getBoundingClientRect().width / 2
        if (!radius) return
        active.current = {
          pointerId: event.pointerId,
          x: event.clientX,
          y: event.clientY,
          radius
        }
        setOrigin({
          x: event.clientX - rect.left,
          y: event.clientY - rect.top
        })
        setPosition({ x: 0, y: 0 })
        onInput(Vector2.Zero())
        event.currentTarget.setPointerCapture(event.pointerId)
      }}
      onPointerMove={update}
      onPointerUp={finish}
      onPointerCancel={finish}
      onLostPointerCapture={finish}
    >
      <div
        className="game-movement-visual"
        style={origin ? { left: origin.x, top: origin.y } : undefined}
      >
        <div className="game-stick" ref={stick}>
          <div
            className="game-puck"
            style={{
              transform:
                `translate(${position.x * 95}%, ${position.y * 95}%)`
            }}
          />
        </div>
        <span>Move</span>
      </div>
    </div>
  )
}

function Hud({ state }: { state: HudState }) {
  return (
    <div className="game-hud">
      <div className="game-hud-info">
        <div className="game-hud-version">{state.version}</div>
        <strong>Babylon Walking</strong>
        <div>{formatHudLevelScore(state.level, state.score)}</div>
        <div className="game-inventory">
          {state.inventory.slice(0, state.slotCount).map((item, index) => (
            <div className="game-inventory-slot" key={index}>
              {item && <img src={item.imageUrl} alt="" />}
            </div>
          ))}
        </div>
      </div>
      {(state.enabled || state.prompt) && state.controller && (
        <div className="game-controls">
          {state.enabled ? (
            <Movement onInput={state.controller.movement.onInput} />
          ) : <div className="game-movement-placeholder" />}
          <div className="game-actions">
            {state.controller.actions?.filter((action) =>
              state.enabled || action.id === 'shoot'
            ).map((action) => (
              <div className="game-control" key={action.id}>
                <button
                  aria-label={action.label}
                  className="game-action game-puck"
                  onPointerDown={(event) => {
                    event.preventDefault()
                    if (state.prompt) {
                      state.prompt.buttons[0]?.onClick()
                    } else {
                      action.onPressed()
                    }
                  }}
                  type="button"
                />
                <span>
                  {action.label} {action.shortcut && `(${action.shortcut})`}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
      {state.prompt && (
        <div className="game-prompt" role="dialog">
          <strong>{state.prompt.title}</strong>
          <p>{state.prompt.body}</p>
          {state.prompt.buttons.map((button) => (
            <button key={button.label} onClick={button.onClick} type="button">
              {button.label}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export class ReactProductionHud {
  private readonly root: Root
  private readonly element: HTMLDivElement
  private state: HudState

  public constructor(
    _scene: Scene,
    level: string,
    version: string,
    slotCount: number,
    downloadSize: string,
    target: HTMLElement
  ) {
    this.element = document.createElement('div')
    this.element.className = 'game-hud-container'
    target.append(this.element)
    this.root = createRoot(this.element)
    this.state = {
      enabled: true,
      inventory: createInventorySlots(null, 0, slotCount),
      level,
      score: 0,
      slotCount,
      version: downloadSize ? `${version} - ${downloadSize}` : version
    }
    this.render()
  }

  public setScore(score: number): void { this.patch({ score }) }
  public setLevel(level: string): void { this.patch({ level }) }
  public setInventory(inventory: InventorySlots): void {
    this.patch({ inventory })
  }
  public setInventorySlotCount(slotCount: number): void {
    this.patch({ slotCount })
  }
  public showPrompt(prompt: PromptOptions): void { this.patch({ prompt }) }
  public hidePrompt(): void { this.patch({ prompt: undefined }) }
  public updateLayout(): void { /* CSS responds to its viewport. */ }

  public addVirtualController(controller: VirtualControllerOptions) {
    this.patch({ controller })
    return {
      setEnabled: (enabled: boolean) => {
        if (!enabled) controller.movement.onInput(Vector2.Zero())
        this.patch({ enabled })
      }
    }
  }

  public dispose(): void {
    this.root.unmount()
    this.element.remove()
  }

  private patch(update: Partial<HudState>): void {
    this.state = { ...this.state, ...update }
    this.render()
  }

  private render(): void { this.root.render(<Hud state={this.state} />) }
}
