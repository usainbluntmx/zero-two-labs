'use client'

import { usePathname } from 'next/navigation'
import Link from 'next/link'
import { useState } from 'react'

const navItems = [
  { key: 'H', label: 'HOME',       icon: 'terminal', href: '/'      },
  { key: 'W', label: 'WHO WE ARE', icon: 'info',     href: '/about' },
  { key: 'T', label: 'TEAM',       icon: 'group',    href: '/team'  },
]

export default function Sidebar() {
  const pathname = usePathname()

  return (
    <aside
      style={{
        position: 'fixed',
        left: 0,
        top: 0,
        zIndex: 50,
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        width: '16rem',
        backgroundColor: '#131313',
        borderRight: '1px solid #3b4b37',
        fontFamily: 'Space Grotesk',
        letterSpacing: '-0.02em',
        textTransform: 'uppercase',
        fontSize: '14px',
      }}
    >
      {/* Brand */}
      <div style={{ padding: '2rem 2rem 2.5rem', borderBottom: '1px solid #3b4b37' }}>
        <h1 style={{ fontSize: '20px', fontWeight: 900, color: '#00FF41', letterSpacing: '-0.05em' }}>
          ZERO<span style={{ color: '#3b4b37' }}>_</span>TWO<span style={{ color: '#3b4b37' }}>_</span>LABS
        </h1>
        <p style={{ fontSize: '10px', color: '#3b4b37', letterSpacing: '0.2em', marginTop: '4px' }}>
          WEB3_STUDIO
        </p>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: '1.5rem 1rem 0', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        {navItems.map((item) => (
          <NavItem
            key={item.key}
            item={item}
            isActive={pathname === item.href}
          />
        ))}
      </nav>
    </aside>
  )
}

function NavItem({
  item,
  isActive,
}: {
  item: { key: string; label: string; icon: string; href: string }
  isActive: boolean
}) {
  const [hovered, setHovered] = useState(false)
  const highlighted = isActive || hovered

  return (
    <Link
      href={item.href}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '1rem',
        padding: '0.75rem 1rem',
        color: highlighted ? '#00FF41' : '#3b4b37',
        backgroundColor: highlighted ? '#1c1b1b' : 'transparent',
        borderLeft: isActive ? '4px solid #00FF41' : '4px solid transparent',
        fontWeight: isActive ? 700 : 400,
        transition: 'all 0.15s',
        textDecoration: 'none',
      }}
    >
      <span className="material-symbols-outlined">{item.icon}</span>
      <span>[{item.key}]{item.label.slice(1)}</span>
    </Link>
  )
}
