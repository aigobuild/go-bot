import { useCallback, useEffect, useRef, useState } from 'react'
import Icon from './Icon'
import Wires from './Wires'
import BotCard from './BotCard'
import ManagerBar from './ManagerBar'
import ActivityLog from './ActivityLog'
import FlowPanel from './FlowPanel'
import { BOTS, FLOW, DISPATCH_STEPS, LINKS } from './data'

const initialNodes = () => Object.fromEntries(BOTS.map(b => [b.id, {
  pos: { x: Math.round(b.x / 100 * window.innerWidth), y: Math.round(b.y / 100 * window.innerHeight) },
  inputs: {},
}]))

export default function App() {
  const [nodes, setNodes] = useState(initialNodes)
  const [selected, setSelected] = useState(null)
  const [focusMode, setFocusMode] = useState(false)
  const [zoom, setZoom] = useState(1)
  const [version, setVersion] = useState(0)
  const [prompt, setPrompt] = useState('')
  const [logs, setLogs] = useState([{ who: 'system', msg: 'canvas ready' }])
  const [flowOpen, setFlowOpen] = useState(false)
  const [pulsing, setPulsing] = useState(null)
  const [toastMsg, setToastMsg] = useState('')
  const [building, setBuilding] = useState(false)
  const [pipeline, setPipeline] = useState(100)
  const [pipelineText, setPipelineText] = useState('5/5 Bots Synced')
  const [buildStatus, setBuildStatus] = useState('Compiled')
  const [positions, setPositions] = useState({})
  const canvasRef = useRef(null)
  const refs = useRef({})
  const drag = useRef(null)
  const timers = useRef([])

  const toast = useCallback(msg => {
    setToastMsg(msg)
    clearTimeout(toast._t)
    toast._t = setTimeout(() => setToastMsg(''), 2200)
  }, [])

  const log = useCallback((who, msg) => setLogs(prev => [{ who, msg }, ...prev].slice(0, 30)), [])

  const registerRef = useCallback((id, el) => { refs.current[id] = el }, [])

  const measure = useCallback(() => {
    const cb = canvasRef.current?.getBoundingClientRect()
    if (!cb) return
    const next = {}
    Object.entries(refs.current).forEach(([id, el]) => {
      if (!el) return
      const r = el.getBoundingClientRect()
      next[id] = { left: r.left - cb.left, right: r.right - cb.left, y: r.top - cb.top, height: r.height }
    })
    setPositions(next)
  }, [])

  useEffect(() => {
    measure()
    const t = setTimeout(measure, 300)
    window.addEventListener('resize', measure)
    return () => { window.removeEventListener('resize', measure); clearTimeout(t); timers.current.forEach(clearTimeout) }
  }, [measure])

  const select = useCallback(id => {
    setSelected(id)
    if (id) log('select', id.toUpperCase() + ' focused')
  }, [log])

  const onDragStart = (e, id) => {
    e.preventDefault()
    const el = refs.current[id]
    if (!el) return
    const r = el.getBoundingClientRect()
    drag.current = { id, sx: e.clientX, sy: e.clientY, left: r.left, top: r.top }
    el.setPointerCapture(e.pointerId)
    const move = ev => {
      const d = drag.current
      if (!d) return
      const x = d.left + ev.clientX - d.sx
      const y = d.top + ev.clientY - d.sy
      setNodes(prev => ({ ...prev, [d.id]: { ...prev[d.id], pos: { x, y } } }))
      measure()
    }
    const up = () => {
      drag.current = null
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', up)
    }
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', up)
  }

  const inputChange = (id, key, value) => {
    if (key === '__finish') {
      const messages = { copy: 'Code copied', like: 'Build approved', flag: 'Issue flagged', refresh: 'Recompiling…', ship: 'Shipped to production' }
      toast(messages[value] || 'Done')
      if (value === 'refresh') runBuild()
      return
    }
    setNodes(prev => ({ ...prev, [id]: { ...prev[id], inputs: { ...prev[id].inputs, [key]: value } } }))
  }

  const pulse = id => {
    setPulsing(id)
    timers.current.push(setTimeout(() => setPulsing(null), 850))
  }

  const dispatch = useCallback(() => {
    const v = prompt.trim()
    if (!v) { toast('Type a brief first'); return }
    log('bot1', v.slice(0, 70) + (v.length > 70 ? '…' : ''))
    setPrompt('')
    DISPATCH_STEPS.forEach(([id, msg], i) => {
      timers.current.push(setTimeout(() => {
        setSelected(id); log(id, msg); pulse(id)
      }, i * 520))
    })
    timers.current.push(setTimeout(() => toast('Flow complete — app bundled'), DISPATCH_STEPS.length * 520))
  }, [prompt, log, toast])

  const runBuild = useCallback(() => {
    if (building) { toast('Build already running'); return }
    setBuilding(true); setPipeline(0); setPipelineText('0/5 Bots Synced'); setBuildStatus('Building…')
    const ids = ['bot2', 'bot3', 'bot4', 'bot5', 'finish']
    ids.forEach((id, i) => timers.current.push(setTimeout(() => {
      setSelected(id); pulse(id)
      setPipeline((i + 1) * 20); setPipelineText((i + 1) + '/5 Bots Synced'); log(id, 'synced')
      if (i === ids.length - 1) { setBuildStatus('Compiled'); setBuilding(false); toast('Build complete — 5/5 bots synced') }
    }, i * 450)))
  }, [building, log, toast])

  const applyZoom = z => { setZoom(z); setVersion(v => v + 1); setTimeout(measure, 50) }
  const toggleFocus = () => {
    const next = !focusMode
    setFocusMode(next)
    toast(next ? 'Focus mode on' : 'Focus mode off')
  }

  const dimFor = id => focusMode && selected && selected !== id

  return (
    <div className="canvas" ref={canvasRef} onClick={() => setSelected(null)}>
      <nav className="nav" onClick={e => e.stopPropagation()}>
        <div className="nav-left">
          <div className="brand">
            <Icon name="robot" size={20} />
            <span>Go Bot</span>
            <a className="signature" href="https://aigo.build" target="_blank" rel="noreferrer" onClick={e => e.stopPropagation()}>aigo.build</a>
          </div>
          <div className="divider" />
          {[['cursor', 'Select'], ['frame', 'Frame'], ['pen', 'Annotate'], ['magic', 'Enhance']].map(([k, t]) => (
            <button key={k} className={`nav-tool ${selected === k ? 'active' : ''}`} title={t} onClick={() => toast(t + ' tool selected')}><Icon name={k} size={18} /></button>
          ))}
          <button className="nav-tool" title="How the flow works" onClick={() => setFlowOpen(v => !v)}><Icon name="map" size={18} /></button>
        </div>
        <div className="nav-right">
          <span className="collab"><i />3 collaborators online</span>
          <button className="build-btn" onClick={runBuild}><Icon name="play" size={17} />Build</button>
          <button className="deploy-btn" onClick={() => toast('Deployed → app://go-bot.finish/prod')}>Deploy</button>
        </div>
      </nav>

      <div className="flow-strip" onClick={e => e.stopPropagation()}>
        <span className="flow-label">Flow</span>
        {FLOW.map((s, i) => (
          <div className="flex items-center gap-2" key={s.id}>
            <button className={`step ${selected === s.id ? 'active' : ''}`} onClick={() => select(s.id)}>
              <span className={`t-${s.color}`}>{s.n}</span> {s.label}
            </button>
            {i < FLOW.length - 1 && <Icon name="arrowRight" size={13} className="text-gray-600" />}
          </div>
        ))}
      </div>

      <Wires positions={positions} version={version} />

      {BOTS.map(bot => (
        <BotCard
          key={bot.id}
          bot={bot}
          state={nodes[bot.id]}
          selected={selected === bot.id}
          dim={dimFor(bot.id)}
          pulsing={pulsing === bot.id}
          onSelect={select}
          onDragStart={onDragStart}
          onInputChange={inputChange}
          registerRef={registerRef}
          build={{ status: buildStatus, pipeline, pipelineText }}
        />
      ))}

      <ManagerBar
        prompt={prompt} setPrompt={setPrompt} onSend={dispatch} onToast={toast}
        onMic={() => { setPrompt('Voice brief: build a production dashboard with auth, charts and dark theme'); toast('Voice transcribed') }}
      />

      <div className="right-tools" onClick={e => e.stopPropagation()}>
        {[['sun', 'Focus mode', toggleFocus], ['layers', 'Layers', () => toast('Layers tool selected')], ['magic', 'Enhance all', () => toast('Enhancing all prompts…')], ['save', 'Save', () => toast('Canvas saved')]].map(([icon, t, fn]) => (
          <button key={icon} title={t} onClick={fn}><Icon name={icon} size={18} /></button>
        ))}
      </div>

      <div className="zoom" onClick={e => e.stopPropagation()}>
        <button onClick={() => applyZoom(Math.max(.6, +(zoom - .1).toFixed(2)))}><Icon name="minus" size={17} /></button>
        <button className="zoom-val" onClick={() => applyZoom(1)}>{Math.round(zoom * 100)}%</button>
        <button onClick={() => applyZoom(Math.min(1.4, +(zoom + .1).toFixed(2)))}><Icon name="plus" size={17} /></button>
      </div>

      <ActivityLog logs={logs} onClear={() => setLogs([{ who: 'system', msg: 'log cleared' }])} />

      <FlowPanel
        open={flowOpen}
        onClose={() => setFlowOpen(false)}
        onRun={() => { setFlowOpen(false); setPrompt('Run the full Go Bot flow on my brief'); setTimeout(dispatch, 50) }}
      />

      <div className={`toast ${toastMsg ? 'show' : ''}`}>{toastMsg}</div>
    </div>
  )
}
