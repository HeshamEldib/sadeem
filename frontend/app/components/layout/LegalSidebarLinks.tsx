'use client'

import Link from 'next/link'
import {usePathname} from 'next/navigation'
import {cn} from '@/lib/utils'

interface LinkItem {
  href: string
  label: string
}

export default function LegalSidebarLinks({links}: {links: LinkItem[]}) {
  const pathname = usePathname()

  return (
    <nav className="space-y-1">
      {links.map((link) => {
        const isActive = pathname === link.href

        return (
          <Link
            key={link.href}
            href={link.href}
            className={cn(
              'block px-4 py-3 rounded-sm transition-all duration-200 border-s-2',
              isActive
                ? 'bg-white/10 text-white font-bold border-white'
                : 'text-sadeem-gray hover:text-white hover:bg-white/5 border-transparent',
            )}
          >
            {link.label}
          </Link>
        )
      })}
    </nav>
  )
}
