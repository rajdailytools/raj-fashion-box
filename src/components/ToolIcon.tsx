import React from 'react';
import {
  Ruler,
  Palette,
  Shirt,
  Layers,
  Wallet,
  Scissors,
  Gem,
  Sparkles,
  UserCheck,
  ArrowLeftRight,
  Footprints,
  Heart,
  CalendarDays,
  FolderKanban,
  Briefcase,
  Calculator,
  Percent,
  PieChart,
  SwatchBook,
  ClipboardList,
  Compass,
} from 'lucide-react';

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Ruler,
  Palette,
  Shirt,
  Layers,
  Wallet,
  Scissors,
  Gem,
  Sparkles,
  UserCheck,
  ArrowLeftRight,
  Footprints,
  Heart,
  CalendarDays,
  FolderKanban,
  Briefcase,
  Calculator,
  Percent,
  PieChart,
  SwatchBook,
  ClipboardList,
  Compass,
};

export function ToolIcon({ name, className = 'w-5 h-5' }: { name: string; className?: string }) {
  const Icon = ICON_MAP[name] || Sparkles;
  return <Icon className={className} />;
}
