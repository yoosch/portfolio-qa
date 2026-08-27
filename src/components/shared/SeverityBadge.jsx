import clsx from 'clsx'

const severityConfig = {
  CRITICAL: { bg: 'bg-rose-200 dark:bg-rose-900/50',   text: 'text-rose-800 dark:text-rose-200' },
  HIGH:     { bg: 'bg-red-100 dark:bg-red-900/30',     text: 'text-red-700 dark:text-red-400' },
  MAJOR:    { bg: 'bg-amber-100 dark:bg-amber-900/30', text: 'text-amber-700 dark:text-amber-400' },
  MEDIUM:   { bg: 'bg-orange-100 dark:bg-orange-900/30', text: 'text-orange-700 dark:text-orange-400' },
  LOW:      { bg: 'bg-green-100 dark:bg-green-900/30', text: 'text-green-700 dark:text-green-400' },
}

export default function SeverityBadge({ level, label, size = 'sm' }) {
  const cfg = severityConfig[level] ?? severityConfig['MEDIUM']
  return (
    <span className={clsx(
      'inline-flex items-center font-semibold rounded uppercase tracking-wide',
      cfg.bg, cfg.text,
      size === 'sm' && 'px-2 py-0.5 text-xs',
      size === 'md' && 'px-2.5 py-1 text-xs',
    )}>
      {label || level}
    </span>
  )
}
