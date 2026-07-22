import type { PropsWithChildren } from 'react'

interface SurfaceCardProps extends PropsWithChildren {
  className?: string
}

export default function SurfaceCard({ children, className = '' }: SurfaceCardProps) {
  return <section className={`glass-panel rounded-[28px] p-6 ${className}`}>{children}</section>
}
