import {
  Crown, Route, Users, Shield, Palette, Server, Cpu, AppWindow,
  ChevronDown, Plus, ArrowRight, Play, Map, Sun, Layers, Sparkles,
  Save, Minus, X, Globe, Camera, Bolt, ArrowUp, Mic, Copy, ThumbsUp,
  ThumbsDown, RefreshCw, ExternalLink, MousePointer2, Frame, PenTool,
  CircleDot, Check, Trash2,
} from 'lucide-react'

const map = {
  crown: Crown, route: Route, users: Users, shield: Shield, palette: Palette,
  server: Server, cpu: Cpu, window: AppWindow, chevron: ChevronDown, plus: Plus,
  arrowRight: ArrowRight, play: Play, map: Map, sun: Sun, layers: Layers,
  magic: Sparkles, save: Save, minus: Minus, close: X, globe: Globe,
  camera: Camera, bolt: Bolt, arrowUp: ArrowUp, mic: Mic, copy: Copy,
  like: ThumbsUp, dislike: ThumbsDown, refresh: RefreshCw, export: ExternalLink,
  cursor: MousePointer2, frame: Frame, pen: PenTool, dot: CircleDot,
  check: Check, trash: Trash2, robot: Sparkles,
}

export default function Icon({ name, size = 16, className = '' }) {
  const C = map[name] || CircleDot
  return <C size={size} className={className} strokeWidth={1.8} />
}
