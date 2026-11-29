import React from 'react'

export function Card({
  children,
  className = '',
  highlight = false,
  interactive = false,
  ...rest
}) {
  const classes = [
    'glass-card',
    highlight ? 'glass-card-highlight' : '',
    interactive ? 'interactive' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div className={classes} {...rest}>
      {children}
    </div>
  )
}

export function CardHeader({ title, subtitle, icon: Icon, action }) {
  return (
    <div className="card-header">
      <div>
        <h3 className="card-title">
          {Icon && <Icon size={18} style={{ color: 'var(--accent-cyan)', flexShrink: 0 }} />}
          <span>{title}</span>
        </h3>
        {subtitle && <p className="card-subtitle">{subtitle}</p>}
      </div>
      {action && <div>{action}</div>}
    </div>
  )
}

export function Badge({ children, variant = 'default', className = '' }) {
  const variantClass = variant !== 'default' ? `badge-${variant}` : ''
  return <span className={`badge ${variantClass} ${className}`}>{children}</span>
}

export function ProgressBar({ value = 0, tone = 'default', ariaLabel }) {
  const clamped = Math.max(0, Math.min(100, Number(value) || 0))
  const toneClass = tone !== 'default' ? tone : ''
  return (
    <div
      className="progress-track"
      role="progressbar"
      aria-valuenow={clamped}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={ariaLabel}
    >
      <div className={`progress-fill ${toneClass}`} style={{ width: `${clamped}%` }} />
    </div>
  )
}

export function ProgressRing({ value = 0, size = 148, strokeWidth = 11, label = 'Readiness' }) {
  const clamped = Math.max(0, Math.min(100, Number(value) || 0))
  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius
  const dashOffset = circumference - (clamped / 100) * circumference

  return (
    <div className="progress-ring-wrap" style={{ width: size, height: size }}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        <defs>
          <linearGradient id="aarohanRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#38bdf8" />
            <stop offset="55%" stopColor="#3b82f6" />
            <stop offset="100%" stopColor="#a855f7" />
          </linearGradient>
        </defs>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="rgba(148, 163, 184, 0.16)"
          strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="url(#aarohanRingGrad)"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
          style={{ transition: 'stroke-dashoffset 0.55s cubic-bezier(0.22, 1, 0.36, 1)' }}
        />
      </svg>
      <div className="progress-ring-center">
        <span className="progress-ring-value">{clamped}%</span>
        <span className="progress-ring-label">{label}</span>
      </div>
    </div>
  )
}

export function EmptyState({ icon: Icon, title, description, action }) {
  return (
    <div className="empty-state">
      {Icon && (
        <div className="empty-state-icon">
          <Icon size={22} />
        </div>
      )}
      <h4 style={{ fontSize: 16, fontWeight: 700 }}>{title}</h4>
      <p style={{ fontSize: 13.5, color: 'var(--text-muted)', maxWidth: 460 }}>{description}</p>
      {action && <div style={{ marginTop: 6 }}>{action}</div>}
    </div>
  )
}

export function LoadingSkeleton({ rows = 3 }) {
  return (
    <div className="stack-sm" aria-busy="true" aria-label="Loading content">
      {Array.from({ length: rows }).map((_, i) => (
        <div
          key={i}
          className="skeleton"
          style={{ height: i === 0 ? 28 : 18, width: i === rows - 1 ? '65%' : '100%' }}
        />
      ))}
    </div>
  )
}
