import Icon from './Icon'
import { EXPLAIN } from './data'

export default function FlowPanel({ open, onClose, onRun }) {
  return (
    <aside className={`flow-panel ${open ? '' : 'hidden'}`}>
      <div className="flow-panel-head">
        <div><h3>How Go Bot flows</h3><p>One brief, five specialists, one shipped app.</p></div>
        <button className="icon-btn" onClick={onClose}><Icon name="close" size={20} /></button>
      </div>
      <div className="flow-panel-body">
        {EXPLAIN.map(s => (
          <div className={`explain explain-${s.color}`} key={s.id}>
            <div className="flex items-center gap-2 mb-1">
              <span className="explain-n">{s.n}</span><b>{s.title}</b>
            </div>
            <p>{s.text}</p>
          </div>
        ))}
      </div>
      <div className="flow-panel-foot"><button className="run-btn" onClick={onRun}>Run the full flow →</button></div>
    </aside>
  )
}
