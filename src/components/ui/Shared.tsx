import type { ReactNode } from 'react'

interface ChipButtonProps {
  active?: boolean
  children: ReactNode
  className?: string
  disabled?: boolean
  onClick?: () => void
  title?: string
  type?: 'button' | 'submit'
}

export function ChipButton({
  active = false,
  children,
  className = '',
  disabled = false,
  onClick,
  title,
  type = 'button',
}: ChipButtonProps) {
  return (
    <button
      type={type}
      title={title}
      disabled={disabled}
      onClick={onClick}
      className={`rounded-lg border px-3 py-1.5 text-sm transition-colors disabled:cursor-not-allowed disabled:opacity-40 ${
        active
          ? 'border-neutral-500 bg-neutral-800 text-neutral-100'
          : 'border-neutral-800 bg-neutral-900/50 text-neutral-300 hover:border-neutral-700 hover:text-neutral-100'
      } ${className}`}
    >
      {children}
    </button>
  )
}

interface SectionHeaderProps {
  title: string
  description?: string
  step?: number
}

export function SectionHeader({ title, description, step }: SectionHeaderProps) {
  return (
    <div className="mb-4">
      <div className="flex items-center gap-2">
        {step !== undefined && (
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-neutral-800 text-xs font-semibold text-neutral-300">
            {step}
          </span>
        )}
        <h2 className="text-base font-semibold text-neutral-100">{title}</h2>
      </div>
      {description && (
        <p className={`mt-1 text-sm text-neutral-400 ${step !== undefined ? 'pl-8' : ''}`}>
          {description}
        </p>
      )}
    </div>
  )
}

interface EmptyStateProps {
  title: string
  description: string
}

export function EmptyState({ title, description }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-neutral-800 bg-neutral-900/30 px-6 py-10 text-center">
      <p className="text-sm font-medium text-neutral-300">{title}</p>
      <p className="mt-1 max-w-sm text-xs text-neutral-500">{description}</p>
    </div>
  )
}

export function LoadingSpinner({ label = 'Loading…' }: { label?: string }) {
  return (
    <div className="flex items-center justify-center gap-2 text-sm text-neutral-400">
      <span
        className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-neutral-600 border-t-neutral-200"
        aria-hidden="true"
      />
      <span>{label}</span>
    </div>
  )
}
