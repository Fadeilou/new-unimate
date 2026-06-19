import type { CSSProperties } from 'react';
import {
  Menu,
  X,
  ChevronRight,
  ChevronLeft,
  ChevronDown,
  ArrowRight,
  ArrowLeft,
  Bell,
  Search,
  ShieldCheck,
  Shield,
  Lock,
  RotateCcw,
  MapPin,
  GraduationCap,
  Clock,
  Wifi,
  Home,
  Download,
  FileText,
  Check,
  CheckCircle2,
  AlertCircle,
  AlertTriangle,
  Info,
  Globe,
  MessageCircle,
  Phone,
  Car,
  Plane,
  Users,
  User,
  Calendar,
  CreditCard,
  Filter,
  Heart,
  Wallet,
  SlidersHorizontal,
  Image as ImageIcon,
  Footprints,
  Map,
  RefreshCw,
  PlayCircle,
  Eye,
  Upload,
  Sparkles,
  BadgeCheck,
  Star,
  type LucideIcon,
} from 'lucide-react';

// ============================================================
// UniMate — icon set. Maps the prototype's named icons onto
// lucide-react (2px rounded line icons). Zero emoji in the UI.
// ============================================================

export type IconName =
  | 'menu'
  | 'x'
  | 'chevR'
  | 'chevL'
  | 'chevD'
  | 'arrowR'
  | 'arrowL'
  | 'bell'
  | 'search'
  | 'shieldCheck'
  | 'shield'
  | 'lock'
  | 'refund'
  | 'pin'
  | 'cap'
  | 'clock'
  | 'wifi'
  | 'home'
  | 'download'
  | 'doc'
  | 'check'
  | 'checkCircle'
  | 'alertCircle'
  | 'alertTri'
  | 'info'
  | 'globe'
  | 'chat'
  | 'phone'
  | 'car'
  | 'plane'
  | 'users'
  | 'user'
  | 'calendar'
  | 'card'
  | 'filter'
  | 'heart'
  | 'wallet'
  | 'sliders'
  | 'image'
  | 'walk'
  | 'map'
  | 'refresh'
  | 'play'
  | 'eye'
  | 'upload'
  | 'spark'
  | 'badgeCheck'
  | 'star';

const MAP: Record<IconName, LucideIcon> = {
  menu: Menu,
  x: X,
  chevR: ChevronRight,
  chevL: ChevronLeft,
  chevD: ChevronDown,
  arrowR: ArrowRight,
  arrowL: ArrowLeft,
  bell: Bell,
  search: Search,
  shieldCheck: ShieldCheck,
  shield: Shield,
  lock: Lock,
  refund: RotateCcw,
  pin: MapPin,
  cap: GraduationCap,
  clock: Clock,
  wifi: Wifi,
  home: Home,
  download: Download,
  doc: FileText,
  check: Check,
  checkCircle: CheckCircle2,
  alertCircle: AlertCircle,
  alertTri: AlertTriangle,
  info: Info,
  globe: Globe,
  chat: MessageCircle,
  phone: Phone,
  car: Car,
  plane: Plane,
  users: Users,
  user: User,
  calendar: Calendar,
  card: CreditCard,
  filter: Filter,
  heart: Heart,
  wallet: Wallet,
  sliders: SlidersHorizontal,
  image: ImageIcon,
  walk: Footprints,
  map: Map,
  refresh: RefreshCw,
  play: PlayCircle,
  eye: Eye,
  upload: Upload,
  spark: Sparkles,
  badgeCheck: BadgeCheck,
  star: Star,
};

// Icons rendered as solid glyphs rather than outlines.
const FILLED = new Set<IconName>(['star', 'play']);

export interface IconProps {
  name: IconName;
  size?: number;
  color?: string;
  /** Stroke width (prototype default 2). */
  stroke?: number;
  style?: CSSProperties;
  'aria-hidden'?: boolean;
}

export function Icon({ name, size = 22, color = 'currentColor', stroke = 2, style }: IconProps) {
  const Glyph = MAP[name];
  const filled = FILLED.has(name);
  return (
    <Glyph
      size={size}
      color={color}
      strokeWidth={stroke}
      fill={filled ? color : 'none'}
      aria-hidden
      style={{ flex: 'none', display: 'block', ...style }}
    />
  );
}
