import { cn } from '@/lib/utils'

// A pill with one choice lit. Segments are equal width and the light slides between them,
// so the gap around it is the same on every side.
export function Segmented({ label, options, value, onChange, className, buttonClassName, lightClassName, children }) {
  const active = Math.max(0, options.findIndex((option) => option.value === value))

  return (
    <div role="group" aria-label={label} className={cn('glass flex items-center rounded-full p-1', className)}>
      {children}
      <div className="relative grid grow auto-cols-fr grid-flow-col">
        <span
          aria-hidden="true"
          className={cn(
            'absolute inset-y-0 left-0 rounded-full bg-brand-navy transition-transform duration-500 ease-glass motion-reduce:transition-none dark:bg-brand-orange-dark',
            lightClassName,
          )}
          style={{ width: `${100 / options.length}%`, transform: `translateX(${active * 100}%)` }}
        />
        {options.map((option) => (
          <button
            key={option.value}
            type="button"
            lang={option.lang}
            aria-pressed={value === option.value}
            onClick={() => onChange(option.value)}
            className={cn(
              'relative min-h-11 cursor-pointer rounded-full px-4 text-sm font-semibold whitespace-nowrap outline-none transition-colors duration-300 focus-visible:ring-2 focus-visible:ring-ring',
              value === option.value ? 'text-white' : 'text-muted-foreground hover:text-foreground',
              buttonClassName,
            )}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  )
}
