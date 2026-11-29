import Icon from './Icon'

const SUGGESTIONS = [
  { icon: 'globe', color: 'sky', label: 'Web Ref Search', prompt: 'Research the brief and write a production spec' },
  { icon: 'camera', color: 'emerald', label: 'Snap & Concise Prompt', prompt: 'Snap the current look and write a concise prompt' },
  { icon: 'bolt', color: 'amber', label: 'Super-Intel Upgrade', prompt: 'Upgrade this to a super-intelligence prompt' },
]
const CHIPS = [
  'Weak → Master Prompt',
  'Intelligent → Super-Intelligence',
  'Auto Screenshot & Dispatch',
]

export default function ManagerBar({ prompt, setPrompt, onSend, onToast, onMic }) {
  return (
    <div className="manager" onClick={e => e.stopPropagation()}>
      <div className="manager-gradient">
        <div className="manager-inner">
          <div className="manager-head">
            <div className="flex items-center gap-2">
              <Icon name="crown" size={16} className="text-rose-400" />
              <span className="font-semibold text-white text-xs">Bot 1 · Bot Manager</span>
              <span className="badge badge-rose">Lead</span>
            </div>
            <span className="manager-tag">Web Search · Screenshots · Prompt Upgrade</span>
          </div>
          <textarea
            className="prompt"
            rows="2"
            value={prompt}
            onChange={e => setPrompt(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); onSend() } }}
            placeholder="Bot 1 (Manager): give a brief — it researches, upgrades the prompt, and dispatches concise instructions to the bot swarm…"
          />
          <div className="manager-actions">
            <div className="flex gap-2 flex-wrap">
              {SUGGESTIONS.map(s => (
                <button key={s.label} className="sug-btn" onClick={() => { setPrompt(s.prompt); onToast('Prompt filled — hit send') }}>
                  <Icon name={s.icon} size={14} className={`text-${s.color}-400`} />{s.label}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-3">
              <button className="icon-btn" onClick={onMic} title="Voice"><Icon name="mic" size={19} /></button>
              <button className="send-btn" onClick={onSend} title="Enhance & Dispatch"><Icon name="arrowUp" size={18} /></button>
            </div>
          </div>
        </div>
      </div>
      <div className="sug-chips">
        {CHIPS.map(c => <button key={c} onClick={() => { setPrompt(c); onToast('Prompt filled — hit send') }}>{c}</button>)}
      </div>
    </div>
  )
}
