import Icon from './Icon'

export default function BotCard({ bot, state, selected, dim, pulsing, onSelect, onDragStart, onInputChange, registerRef, build }) {
  const { id, label, badge, icon, color, width, task, placeholder } = bot

  return (
    <div
      id={id}
      ref={el => registerRef(id, el)}
      className={`node gradient-${color} ${selected ? 'selected' : ''} ${dim ? 'dim' : ''} ${pulsing ? 'pulse-ring' : ''}`}
      style={{ left: state.pos.x, top: state.pos.y, width }}
      onClick={() => onSelect(id)}
    >
      <div className="gradient-card">
        <div className="inner-card compact">
          <div
            className="card-head drag-head"
            title="Drag to move"
            onPointerDown={e => onDragStart(e, id)}
          >
            <div className="card-title">
              <Icon name={icon} size={16} className={`accent-${color}`} />
              <h3>{label}</h3>
            </div>
            <div className="flex items-center gap-2">
              <span className={`badge badge-${color}`}>{badge}</span>
              <span className="grip"><i /><i /><i /><i /><i /><i /></span>
            </div>
          </div>

          <p className="task-line">{task}</p>
          <textarea
            className="bot-area"
            rows="2"
            value={state.inputs.task || ''}
            placeholder={placeholder}
            onChange={e => onInputChange(id, 'task', e.target.value)}
            onPointerDown={e => e.stopPropagation()}
            onClick={e => e.stopPropagation()}
          />

          {id === 'finish' && <FinishPreview build={build} />}
        </div>
      </div>
    </div>
  )
}

function FinishPreview({ build }) {
  return (
    <div className="finish-preview">
      <div className="preview-window">
        <div className="preview-bar">
          <div className="dots"><i /><i /><i /><span>app://go-bot.finish/prod</span></div>
          <span className="version">v1.0 Ready</span>
        </div>
        <div className="preview-stage">
          <div className="preview-side">
            <span className="ps-logo"><Icon name="robot" size={16} /></span>
            {[['cursor', 'Select'], ['frame', 'Layout'], ['palette', 'Theme'], ['server', 'Data'], ['cpu', 'Skills'], ['layers', 'Layers'], ['save', 'Save']].map(([n, t], i) => (
              <span key={n} className={i === 0 ? 'on' : ''} title={t}><Icon name={n} size={14} /></span>
            ))}
          </div>
          <div className="preview-main">
            <div className="pm-head">
              <span>Overview</span>
              <span className="pm-live"><i />LIVE</span>
            </div>
            <div className="pm-hero">
              <div><small>GENUI APPLICATION</small><b>Go Bot Studio</b><span>UI · Sandbox · Skills · Prompt Verified</span></div>
              <span className="pm-hero-badge"><Icon name="check" size={12} /> Ready</span>
            </div>
            <div className="pm-stats">
              <div><small>Bots synced</small><b>5 / 5</b></div>
              <div><small>QA pass</small><b>100%</b></div>
              <div><small>DOM nodes</small><b>142</b></div>
              <div><small>Build</small><b>v1.0</b></div>
            </div>
            <div className="pm-section-head"><span>Activity</span><span>Last 7 days</span></div>
            <div className="pm-chart">
              <svg viewBox="0 0 300 70" preserveAspectRatio="none">
                <defs><linearGradient id="fillG" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#34d399" stopOpacity=".35"/><stop offset="100%" stopColor="#34d399" stopOpacity="0"/></linearGradient></defs>
                {[18, 36, 54].map(y => <line key={y} x1="0" y1={y} x2="300" y2={y} stroke="rgba(255,255,255,.05)" />)}
                <path d="M0 58 C22 52 32 34 54 38 C76 42 88 21 110 26 C132 31 146 12 168 17 C190 22 205 7 226 12 C248 17 266 8 280 10 L300 6 L300 70 L0 70 Z" fill="url(#fillG)"/>
                <path d="M0 58 C22 52 32 34 54 38 C76 42 88 21 110 26 C132 31 146 12 168 17 C190 22 205 7 226 12 C248 17 266 8 280 10 L300 6" fill="none" stroke="#34d399" strokeWidth="1.5"/>
              </svg>
            </div>
            <div className="pm-section-head"><span>Bot pipeline</span><span>All systems go</span></div>
            <div className="pm-bots">
              {[['B1', 'Manager', 'rose'], ['B2', 'Planner', 'amber'], ['B3', 'Design', 'sky'], ['B4', 'Build + QA', 'emerald'], ['B5', 'Skills', 'purple']].map(([id, name, c]) => (
                <div className={`pm-bot pm-${c}`} key={id}><span>{id}</span><b>{name}</b><Icon name="check" size={11} /></div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="finish-status">
        <div className="row">
          <span className={`badge badge-finish ${build.status === 'Building…' ? 'building' : ''}`}><span className="dot" />{build.status}</span>
          <b>{build.pipelineText}</b>
        </div>
        <div className="bar"><div style={{ width: build.pipeline + '%' }} /></div>
      </div>
    </div>
  )
}
