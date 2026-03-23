'use client'

import StatusBar from '@/components/StatusBar'
import Sidebar from '@/components/Sidebar'

export default function Team() {
  return (
    <>
      <StatusBar />
      <Sidebar />

      <main
        style={{
          marginLeft: '16rem',
          marginTop: '3rem',
          minHeight: '100vh',
          position: 'relative',
          overflow: 'hidden',
          padding: '2rem',
        }}
      >
        {/* Dot grid background */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: 'radial-gradient(#3b4b37 0.5px, transparent 0.5px)',
            backgroundSize: '24px 24px',
            pointerEvents: 'none',
          }}
        />
        {/* Scanline */}
        <div
          className="scanline-overlay"
          style={{ position: 'absolute', inset: 0, zIndex: 1, pointerEvents: 'none' }}
        />

        <div style={{ position: 'relative', zIndex: 2, maxWidth: '72rem', margin: '0 auto' }}>

          {/* Page header */}
          <div
            style={{
              marginBottom: '3rem',
              borderLeft: '2px solid #00FF41',
              paddingLeft: '1.5rem',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                fontFamily: 'JetBrains Mono',
                fontSize: '10px',
                color: 'var(--color-outline)',
                textTransform: 'uppercase',
                letterSpacing: '0.2em',
                marginBottom: '0.5rem',
              }}
            >
              <span>ROOT</span>
              <span className="material-symbols-outlined" style={{ fontSize: '14px' }}>chevron_right</span>
              <span>DIRECTORY</span>
              <span className="material-symbols-outlined" style={{ fontSize: '14px' }}>chevron_right</span>
              <span style={{ color: '#00FF41' }}>TEAM</span>
            </div>
            <h1
              style={{
                fontFamily: 'Space Grotesk',
                fontWeight: 900,
                fontSize: 'clamp(2.5rem, 6vw, 4rem)',
                letterSpacing: '-0.05em',
                color: 'var(--color-on-background)',
                textTransform: 'uppercase',
                lineHeight: 0.9,
              }}
            >
              TEAM
            </h1>
            <p
              style={{
                fontFamily: 'JetBrains Mono',
                fontSize: '11px',
                color: 'var(--color-outline-variant)',
                textTransform: 'uppercase',
                letterSpacing: '0.2em',
                marginTop: '0.5rem',
              }}
            >
              Distributed intelligence cluster
            </p>
          </div>

          {/* Single node card */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              border: '1px solid var(--color-outline-variant)',
            }}
          >
            <div
              style={{
                backgroundColor: '#1c1b1b',
                borderRight: '1px solid var(--color-outline-variant)',
                padding: '1.5rem',
                position: 'relative',
                transition: 'background-color 0.2s',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#353534')}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#1c1b1b')}
            >
              {/* Header */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
                <div>
                  <span
                    style={{
                      display: 'block',
                      fontFamily: 'JetBrains Mono',
                      fontSize: '10px',
                      color: 'rgba(0,255,65,0.6)',
                      marginBottom: '4px',
                    }}
                  >
                    UID: NODE_01
                  </span>
                  <h2
                    style={{
                      fontFamily: 'Space Grotesk',
                      fontWeight: 700,
                      fontSize: '20px',
                      color: 'var(--color-on-background)',
                      letterSpacing: '-0.03em',
                    }}
                  >
                    RICHI_XBT
                  </h2>
                </div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '2px 8px',
                    border: '1px solid rgba(0,255,65,0.3)',
                    backgroundColor: 'rgba(0,255,65,0.05)',
                  }}
                >
                  <span
                    style={{
                      width: '6px',
                      height: '6px',
                      backgroundColor: '#00FF41',
                      borderRadius: '50%',
                      animation: 'pulse-glow 2.5s ease-in-out infinite',
                    }}
                  />
                  <span
                    style={{
                      fontFamily: 'JetBrains Mono',
                      fontSize: '9px',
                      color: '#00FF41',
                      letterSpacing: '0.15em',
                      textTransform: 'uppercase',
                    }}
                  >
                    ACTIVE
                  </span>
                </div>
              </div>

              {/* Avatar placeholder */}
              <div
                style={{
                  width: '100%',
                  aspectRatio: '1',
                  backgroundColor: '#0e0e0e',
                  border: '1px solid var(--color-outline-variant)',
                  marginBottom: '1.5rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                {/* Radial glow */}
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'radial-gradient(circle at center, rgba(0,255,65,0.1), transparent 70%)',
                  }}
                />
                {/* Corner accents */}
                <div style={{ position: 'absolute', top: 0, left: 0, width: '8px', height: '8px', borderTop: '1px solid #00FF41', borderLeft: '1px solid #00FF41' }} />
                <div style={{ position: 'absolute', bottom: 0, right: 0, width: '8px', height: '8px', borderBottom: '1px solid #00FF41', borderRight: '1px solid #00FF41' }} />

                {/* Hexagonal node SVG (reusing HeroNode style) */}
                <svg viewBox="0 0 180 180" style={{ width: '80px', height: '80px', opacity: 0.5 }} fill="none">
                  <polygon points="90,10 160,50 160,130 90,170 20,130 20,50" stroke="#00FF41" strokeWidth="1" fill="none" opacity="0.4" />
                  <circle cx="90" cy="90" r="20" stroke="#00FF41" strokeWidth="1.5" fill="none" />
                  <circle cx="90" cy="90" r="5" fill="#00FF41" />
                  <line x1="90" y1="10" x2="90" y2="70" stroke="#00FF41" strokeWidth="0.5" opacity="0.5" />
                  <line x1="160" y1="50" x2="110" y2="75" stroke="#00FF41" strokeWidth="0.5" opacity="0.5" />
                  <line x1="160" y1="130" x2="110" y2="105" stroke="#00FF41" strokeWidth="0.5" opacity="0.5" />
                  <line x1="90" y1="170" x2="90" y2="110" stroke="#00FF41" strokeWidth="0.5" opacity="0.5" />
                  <line x1="20" y1="130" x2="70" y2="105" stroke="#00FF41" strokeWidth="0.5" opacity="0.5" />
                  <line x1="20" y1="50" x2="70" y2="75" stroke="#00FF41" strokeWidth="0.5" opacity="0.5" />
                  <circle cx="90" cy="10" r="3" fill="#00FF41" opacity="0.6" />
                  <circle cx="160" cy="50" r="3" fill="#00FF41" opacity="0.6" />
                  <circle cx="160" cy="130" r="3" fill="#00FF41" opacity="0.6" />
                  <circle cx="90" cy="170" r="3" fill="#00FF41" opacity="0.6" />
                  <circle cx="20" cy="130" r="3" fill="#00FF41" opacity="0.6" />
                  <circle cx="20" cy="50" r="3" fill="#00FF41" opacity="0.6" />
                </svg>
              </div>

              {/* Info */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', fontFamily: 'JetBrains Mono' }}>
                <div>
                  <span
                    style={{
                      display: 'block',
                      fontSize: '9px',
                      color: 'var(--color-outline)',
                      textTransform: 'uppercase',
                      letterSpacing: '0.15em',
                      marginBottom: '2px',
                    }}
                  >
                    Specialty
                  </span>
                  <span style={{ fontSize: '12px', color: '#00FF41' }}>FULLSTACK_DEVELOPER</span>
                </div>

                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(3, 1fr)',
                    gap: '0.5rem',
                    borderTop: '1px solid var(--color-outline-variant)',
                    paddingTop: '1rem',
                  }}
                >
                  {[
                    { label: 'Stack', value: 'EVM+SOL' },
                    { label: 'Focus', value: 'WEB3' },
                    { label: 'Status', value: 'ONLINE' },
                  ].map((stat) => (
                    <div key={stat.label}>
                      <span
                        style={{
                          display: 'block',
                          fontSize: '8px',
                          color: 'var(--color-outline)',
                          textTransform: 'uppercase',
                          letterSpacing: '0.1em',
                        }}
                      >
                        {stat.label}
                      </span>
                      <span style={{ fontSize: '10px', color: 'var(--color-on-background)' }}>
                        {stat.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div
            style={{
              marginTop: '2rem',
              paddingTop: '1rem',
              borderTop: '1px solid var(--color-outline-variant)',
              display: 'flex',
              justifyContent: 'space-between',
              fontFamily: 'JetBrains Mono',
              fontSize: '10px',
              color: 'var(--color-outline-variant)',
              textTransform: 'uppercase',
              letterSpacing: '0.2em',
            }}
          >
            <div style={{ display: 'flex', gap: '2rem' }}>
              <span>SYSTEM_THREADS: 1_STABLE</span>
              <span>MEMORY_LOAD: 100%</span>
            </div>
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
              <span style={{ color: '#00FF41' }}>PROTOCOL_SYNC_COMPLETE</span>
              <span>[V.1.0.0_STABLE]</span>
            </div>
          </div>

        </div>
      </main>
    </>
  )
}
