import { useEffect, useRef } from 'react'
import { createRoot } from 'react-dom/client'
import { startGame } from '../client/scripts/controller/index'
import { App } from './ui/app'
import { useContentShell } from './shared/content-shell-context'
import './ui/style.css'
import './runtime.css'

function GameContent() {
  const host = useRef<HTMLDivElement>(null)
  const paused = useContentShell().paused
  const pausedRef = useRef(paused)
  pausedRef.current = paused

  useEffect(() => {
    if (!host.current) return
    const target = host.current
    const abort = new AbortController()
    let disposed = false
    let cleanup: (() => void) | undefined
    void startGame(target, () => pausedRef.current, abort.signal).then(stop => {
      if (disposed) stop()
      else cleanup = stop
    }).catch((error: unknown) => {
      console.error('[game] Startup failed:', error)
      if (disposed) return
      const message = document.createElement('p')
      message.className = 'webgpu-error'
      message.setAttribute('role', 'alert')
      message.textContent = 'The game could not start. Please reload.'
      target.append(message)
      cleanup = () => message.remove()
    })
    return () => {
      disposed = true
      abort.abort()
      cleanup?.()
    }
  }, [])

  return <div className="game-content" ref={host} />
}

const root = document.getElementById('root')
if (!root) throw new Error('Missing application root')
createRoot(root).render(<App content={<GameContent />} />)
