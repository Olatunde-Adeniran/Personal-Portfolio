export function SectionHeading({
  index,
  title,
}: {
  index: string
  title: string
}) {
  return (
    <div className="flex items-center gap-4">
      <span className="font-mono text-xs text-primary">{index}</span>
      <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-foreground">{title}</h2>
      <span aria-hidden="true" className="h-px flex-1 bg-border" />
    </div>
  )
}
