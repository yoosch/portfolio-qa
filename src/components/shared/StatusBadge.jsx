import clsx from 'clsx'

const statusConfig = {
  PASS:     { bg: 'bg-emerald-100 dark:bg-emerald-900/30', text: 'text-emerald-700 dark:text-emerald-400', dot: 'bg-emerald-500' },
  FAIL:     { bg: 'bg-rose-100 dark:bg-rose-900/30',       text: 'text-rose-700 dark:text-rose-400',       dot: 'bg-rose-500'    },
  BLOCKED:  { bg: 'bg-amber-100 dark:bg-amber-900/30',     text: 'text-amber-700 dark:text-amber-400',     dot: 'bg-amber-500'   },
  RESOLVED: { bg: 'bg-emerald-100 dark:bg-emerald-900/30', text: 'text-emerald-700 dark:text-emerald-400', dot: 'bg-emerald-500' },
  OPEN:     { bg: 'bg-rose-100 dark:bg-rose-900/30',       text: 'text-rose-700 dark:text-rose-400',       dot: 'bg-rose-500'    },
  'IN PROGRESS': { bg: 'bg-blue-100 dark:bg-blue-900/30', text: 'text-blue-700 dark:text-blue-400',        dot: 'bg-blue-500'    },
}

export default function StatusBadge({ status, size = 'sm' }) {
  const cfg = statusConfig[status] ?? statusConfig['BLOCKED']
  return (
    <span className={clsx(
      'inline-flex items-center gap-1.5 font-semibold rounded-full tracking-wide uppercase',
      cfg.bg, cfg.text,
      size === 'sm'  && 'px-2.5 py-0.5 text-xs',
      size === 'md'  && 'px-3 py-1 text-xs',
      size === 'lg'  && 'px-4 py-1.5 text-sm',
    )}>
      <span className={clsx('h-1.5 w-1.5 rounded-full', cfg.dot)} />
      {status}
    </span>
  )
}
