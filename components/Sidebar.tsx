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
  const [open, setOpen] = useState(false)

  return (
    <>
      {/* Hamburger — mobile only */}
      <button
        onClick={() => setOpen(!open)}
        aria-label="Toggle menu"
        style={{
          position: 'fixed',
          top: '0.75rem',
          left: '1rem',
          zIndex: 200,
          backgroundColor: 'transparent',
          border: '1px solid #3b4b37',
          padding: '0.4rem',
          cursor: 'pointer',
          color: '#00FF41',
          display: 'none',
        }}
        className="hamburger-btn"
      >
        <span className="material-symbols-outlined" style={{ fontSize: '22px', display: 'block', lineHeight: 1 }}>
          {open ? 'close' : 'menu'}
        </span>
      </button>

      {/* Backdrop */}
      {open && (
        <div
          onClick={() => setOpen(false)}
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(0,0,0,0.75)',
            zIndex: 90,
          }}
          className="sidebar-backdrop"
        />
      )}

      {/* Sidebar panel */}
      <aside
        className={open ? 'sidebar sidebar--open' : 'sidebar'}
        style={{
          position: 'fixed',
          left: 0,
          top: 0,
          zIndex: 100,
          display: 'flex',
          flexDirection: 'column',
          height: '100%',
          width: '16rem',
          backgroundColor: '#131313',
          borderRight: '1px solid #3b4b37',
          fontFamily: 'Space Grotesk',
          textTransform: 'uppercase',
          fontSize: '14px',
          transition: 'transform 0.25s ease',
        }}
      >
        <div style={{ padding: '2rem 2rem 2.5rem', borderBottom: '1px solid #3b4b37' }}>
          <h1 style={{ fontSize: '20px', fontWeight: 900, color: '#00FF41', letterSpacing: '-0.05em' }}>
            ZERO<span style={{ color: '#3b4b37' }}>_</span>TWO<span style={{ color: '#3b4b37' }}>_</span>LABS
          </h1>
          <p style={{ fontSize: '11px', color: '#3b4b37', letterSpacing: '0.2em', marginTop: '4px' }}>
            WEB3_STUDIO
          </p>
        </div>

        <nav style={{ flex: 1, padding: '1.5rem 1rem 0', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          {navItems.map((item) => (
            <NavItem
              key={item.key}
              item={item}
              isActive={pathname === item.href}
              onNavigate={() => setOpen(false)}
            />
          ))}
        </nav>
      </aside>

      <style>{`
        @media (max-width: 768px) {
          .hamburger-btn    { display: block !important; }
          .sidebar          { transform: translateX(-100%); }
          .sidebar--open    { transform: translateX(0); }
        }
        @media (min-width: 769px) {
          .hamburger-btn    { display: none !important; }
          .sidebar-backdrop { display: none !important; }
          .sidebar          { transform: translateX(0) !important; }
        }
      `}</style>
    </>
  )
}

function NavItem({
  item,
  isActive,
  onNavigate,
}: {
  item: { key: string; label: string; icon: string; href: string }
  isActive: boolean
  onNavigate: () => void
}) {
  const [hovered, setHovered] = useState(false)
  const highlighted = isActive || hovered

  return (
    <Link
      href={item.href}
      onClick={onNavigate}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '1rem',
        padding: '0.85rem 1rem',
        color: highlighted ? '#00FF41' : '#3b4b37',
        backgroundColor: highlighted ? '#1c1b1b' : 'transparent',
        borderLeft: isActive ? '4px solid #00FF41' : '4px solid transparent',
        fontWeight: isActive ? 700 : 400,
        transition: 'all 0.15s',
        textDecoration: 'none',
        fontSize: '15px',
        letterSpacing: '-0.02em',
      }}
    >
      <span className="material-symbols-outlined">{item.icon}</span>
      <span>[{item.key}]{item.label.slice(1)}</span>
    </Link>
  )
}
