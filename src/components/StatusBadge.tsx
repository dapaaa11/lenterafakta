import { AlertTriangle, CheckCircle2, XOctagon } from 'lucide-react';
import type { FactCheckStatus } from '@/types/database';

interface StatusBadgeProps {
  status: FactCheckStatus;
  size?: 'sm' | 'md';
}

const STATUS_CONFIG: Record<
  FactCheckStatus,
  {
    label: string;
    classes: string;
    Icon: typeof XOctagon;
  }
> = {
  HOAKS: {
    label: 'HOAKS',
    classes: 'bg-red-700 text-white border-red-800',
    Icon: XOctagon,
  },
  SEBAGIAN_BENAR: {
    label: 'DISINFORMASI / SEBAGIAN BENAR',
    classes: 'bg-amber-400 text-slate-950 border-amber-600',
    Icon: AlertTriangle,
  },
  FAKTA: {
    label: 'FAKTA',
    classes: 'bg-emerald-700 text-white border-emerald-800',
    Icon: CheckCircle2,
  },
};

export default function StatusBadge({ status, size = 'sm' }: StatusBadgeProps) {
  const config = STATUS_CONFIG[status];
  const Icon = config.Icon;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border font-bold tracking-wide ${
        size === 'md' ? 'px-4 py-1.5 text-sm' : 'px-3 py-1 text-xs'
      } ${config.classes}`}
    >
      <Icon className={size === 'md' ? 'h-4 w-4 shrink-0' : 'h-3.5 w-3.5 shrink-0'} aria-hidden="true" />
      <span>{config.label}</span>
    </span>
  );
}
