export default function ActivityLog({ logs, onClear }) {
  return (
    <div className="activity">
      <div className="activity-head"><span>Activity</span><button onClick={onClear}>clear</button></div>
      <div className="activity-list">
        {logs.map((l, i) => <div className="log-line" key={i}><b>{l.who}</b> · {l.msg}</div>)}
      </div>
    </div>
  )
}
