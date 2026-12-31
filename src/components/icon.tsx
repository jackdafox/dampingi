import type { ReactNode } from 'react'
import type { IconName } from './types'

type IconProps = {
  name: IconName
  className?: string
  variant?: 'outline' | 'solid'
}

export function Icon({ name, className = 'h-5 w-5', variant = 'outline' }: IconProps) {
  const paths: Record<IconName, ReactNode> = {
    arrow: <><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></>,
    calendar: <><rect x="3" y="4" width="18" height="17" rx="2" /><path d="M16 2v4M8 2v4M3 10h18" /><path d="M8 14h.01M12 14h.01M16 14h.01M8 17h.01M12 17h.01" /></>,
    chevronLeft: <path d="m15 18-6-6 6-6" />,
    chevronRight: <path d="m9 18 6-6-6-6" />,
    device: <><rect x="3" y="4" width="18" height="13" rx="2" /><path d="M8 21h8M12 17v4" /></>,
    home: <><path d="m3 10 9-7 9 7" /><path d="M5 9v11h14V9M9 20v-7h6v7" /></>,
    list: <><path d="M8 6h13M8 12h13M8 18h13" /><path d="M3 6h.01M3 12h.01M3 18h.01" /></>,
    search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
    user: <><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>,
  }
  const solidPaths: Partial<Record<IconName, ReactNode>> = {
    calendar: <><rect x="3" y="4" width="18" height="17" rx="3" /><rect x="7" y="2" width="2" height="5" rx="1" /><rect x="15" y="2" width="2" height="5" rx="1" /><path d="M3 9h18v2H3z" fill="var(--surface)" /><rect x="7" y="14" width="2" height="2" rx="1" fill="var(--surface)" /><rect x="11" y="14" width="2" height="2" rx="1" fill="var(--surface)" /><rect x="15" y="14" width="2" height="2" rx="1" fill="var(--surface)" /></>,
    home: <path d="M12 2.8 2 11l1.5 1.7L5 11.5v8A2.5 2.5 0 0 0 7.5 22H10v-6h4v6h2.5A2.5 2.5 0 0 0 19 19.5v-8l1.5 1.2L22 11z M10 22v-6h4v6z" fillRule="evenodd" />,
    list: <><circle cx="4.5" cy="6" r="1.5" /><circle cx="4.5" cy="12" r="1.5" /><circle cx="4.5" cy="18" r="1.5" /><rect x="9" y="4.5" width="12" height="3" rx="1.5" /><rect x="9" y="10.5" width="12" height="3" rx="1.5" /><rect x="9" y="16.5" width="12" height="3" rx="1.5" /></>,
    user: <><circle cx="12" cy="7.5" r="4.5" /><path d="M3.5 21a8.5 8.5 0 0 1 17 0v1h-17z" /></>,
  }
  const solidIcon = variant === 'solid' && solidPaths[name] !== undefined

  return (
    <svg aria-hidden="true" className={className} fill={solidIcon ? 'currentColor' : 'none'} stroke={solidIcon ? 'none' : 'currentColor'} strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" viewBox="0 0 24 24">
      {solidIcon ? solidPaths[name] : paths[name]}
    </svg>
  )
}
