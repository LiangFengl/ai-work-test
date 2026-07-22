interface SectionTitleProps {
  eyebrow: string
  title: string
  description: string
}

export default function SectionTitle({ eyebrow, title, description }: SectionTitleProps) {
  return (
    <div className="mb-5 space-y-2">
      <p className="text-xs uppercase tracking-[0.38em] text-cyan-300/80">{eyebrow}</p>
      <h2 className="font-display text-3xl text-white md:text-4xl">{title}</h2>
      <p className="max-w-2xl text-sm leading-7 text-slate-300">{description}</p>
    </div>
  )
}
