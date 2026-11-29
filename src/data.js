export const BOTS = [
  {
    id: 'bot2', label: 'Bot 2 · Planner', badge: 'PLAN',
    icon: 'route', color: 'amber', x: 6, y: 30, width: 250,
    task: 'Set the directive',
    placeholder: 'Directive: full-stack GenUI build…',
  },
  {
    id: 'bot3', label: 'Bot 3 · Design', badge: 'DESIGN',
    icon: 'palette', color: 'sky', x: 28, y: 16, width: 250,
    task: 'Design the interface',
    placeholder: 'Tokens, layout, components…',
  },
  {
    id: 'bot4', label: 'Bot 4 · Build + QA', badge: 'BUILD',
    icon: 'server', color: 'emerald', x: 28, y: 46, width: 250,
    task: 'Build and test',
    placeholder: 'Sandbox test or target…',
  },
  {
    id: 'bot5', label: 'Bot 5 · Skills', badge: 'SKILLS',
    icon: 'cpu', color: 'purple', x: 52, y: 30, width: 250,
    task: 'Apply skills',
    placeholder: 'Skill or suggestion…',
  },
  {
    id: 'finish', label: 'App Finish · Live Preview', badge: 'SHIP',
    icon: 'window', color: 'finish', x: 63, y: 17, width: 440,
    task: 'Bundle and ship',
    placeholder: 'Final build notes…',
    preview: true,
  },
]

export const FLOW = [
  { id: 'manager', n: 1, label: 'Brief', color: 'rose' },
  { id: 'bot2', n: 2, label: 'Plan', color: 'amber' },
  { id: 'bot3', n: 3, label: 'Design', color: 'sky' },
  { id: 'bot4', n: 4, label: 'Build + QA', color: 'emerald' },
  { id: 'bot5', n: 5, label: 'Skills', color: 'purple' },
  { id: 'finish', n: 6, label: 'Ship', color: 'finish' },
]

export const EXPLAIN = [
  { id: 'manager', n: 1, color: 'rose', title: 'Bot 1 · Bot Manager', text: 'You give a brief. The Manager researches, upgrades the prompt, and dispatches concise instructions to the swarm.' },
  { id: 'bot2', n: 2, color: 'amber', title: 'Bot 2 · Planner', text: 'Sets the directive and locks the architecture so the swarm stays on-target.' },
  { id: 'bot3', n: 3, color: 'sky', title: 'Bot 3 · Design', text: 'Turns the spec into components, tokens, and wireframes.' },
  { id: 'bot4', n: 4, color: 'emerald', title: 'Bot 4 · Build + QA', text: 'Runs the build in a sandbox, tests it, and fixes what breaks.' },
  { id: 'bot5', n: 5, color: 'purple', title: 'Bot 5 · Skills', text: 'Pulls domain skills, checks fidelity, and sends suggestions back.' },
  { id: 'finish', n: 6, color: 'finish', title: 'App Finish', text: 'Bundles the verified work into a compiled build, ready to ship.' },
]

export const LINKS = [['bot2', 'bot5'], ['bot3', 'bot5'], ['bot4', 'bot5'], ['bot5', 'finish']]

export const DISPATCH_STEPS = [
  ['manager', 'researching + upgrading prompt'],
  ['bot2', 'directive locked'],
  ['bot3', 'design drafted'],
  ['bot4', 'QA running'],
  ['bot5', 'skills applied'],
  ['finish', 'build compiled'],
]
