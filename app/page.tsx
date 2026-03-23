import StatusBar from '@/components/StatusBar'
import Sidebar from '@/components/Sidebar'
import HeroNode from '@/components/HeroNode'

export default function Home() {
  return (
    <>
      <StatusBar />
      <Sidebar />

      <main
        style={{
          marginLeft: '16rem',
          minHeight: '100vh',
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
          padding: '4rem 0',
        }}
      >
        {/* Background */}
        <div className="absolute inset-0 grid-bg" style={{ opacity: 0.2 }} />
        <div className="absolute inset-0 scanline-overlay" />

        {/* Vertical label */}
        <div
          style={{
            position: 'absolute',
            top: '6rem',
            left: '3rem',
            fontFamily: 'JetBrains Mono',
            fontSize: '9px',
            color: 'var(--color-outline)',
            letterSpacing: '0.4em',
            textTransform: 'uppercase',
            opacity: 0.4,
            writingMode: 'vertical-lr',
          }}
        >
          ZERO_TWO_LABS // EVM + SOLANA // WEB3_INFRA
        </div>

        {/* TX Throughput indicator */}
        <div style={{ position: 'absolute', bottom: '3rem', right: '3rem', textAlign: 'right' }}>
          <div
            style={{
              fontFamily: 'Space Grotesk',
              fontSize: '10px',
              color: '#00FF41',
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              marginBottom: '0.5rem',
            }}
          >
            TX_THROUGHPUT
          </div>
          <div
            style={{
              position: 'relative',
              height: '4px',
              width: '12rem',
              overflow: 'hidden',
              backgroundColor: 'var(--color-surface-container-high)',
            }}
          >
            <div
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                height: '100%',
                width: '75%',
                backgroundColor: 'var(--color-primary-container)',
                boxShadow: '0 0 10px #00FF41',
              }}
            />
            <div
              className="scan-bar"
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                height: '100%',
                width: '2rem',
                backgroundColor: 'rgba(255,255,255,0.2)',
                filter: 'blur(2px)',
              }}
            />
          </div>
        </div>

        {/* Hero content */}
        <div
          style={{
            position: 'relative',
            zIndex: 10,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            maxWidth: '56rem',
            width: '100%',
            padding: '0 2rem',
          }}
        >
          {/* Hero node — moved up with negative margin */}
          <div style={{ marginBottom: '1rem', marginTop: '-4rem' }}>
            <HeroNode />
          </div>

          {/* Headline — single line */}
          <h2
            style={{
              fontFamily: 'Space Grotesk',
              fontWeight: 900,
              fontSize: 'clamp(3rem, 7vw, 5rem)',
              letterSpacing: '-0.05em',
              color: 'var(--color-on-background)',
              lineHeight: 0.9,
              marginBottom: '1.5rem',
              whiteSpace: 'nowrap',
            }}
          >
            BUILD <span style={{ color: '#00FF41' }}>ONCHAIN</span>
          </h2>

          {/* Subtext */}
          <p
            style={{
              fontFamily: 'JetBrains Mono',
              fontSize: '14px',
              color: 'var(--color-on-surface-variant)',
              maxWidth: '32rem',
              lineHeight: 1.7,
              marginBottom: '0.5rem',
            }}
          >
            At Zero Two Labs, we design and develop{' '}
            <span style={{ color: 'var(--color-primary-container)' }}>blockchain infrastructure</span>{' '}
            and Web3 solutions for the future of technology in Latin America
          </p>
          <p
            style={{
              fontFamily: 'JetBrains Mono',
              fontSize: '14px',
              color: 'var(--color-on-surface-variant)',
              maxWidth: '32rem',
              lineHeight: 1.7,
              marginBottom: '3rem',
            }}
          >
            Smart contracts - Open-source SDKs - Sovereign architecture
          </p>

          {/* Stats row — centered under headline */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '2rem',
              width: '100%',
              maxWidth: '40rem',
              borderTop: '1px solid rgba(59,75,55,0.3)',
              paddingTop: '1.5rem',
              textAlign: 'center',
            }}
          >
            {[
              { label: 'Supported Chains', value: 'EVM + SOLANA', dot: false },
              { label: 'Main Stack', value: 'SOLIDITY · RUST', dot: false },
              { label: 'Studio Status', value: 'OPEN_FOR_WORK', dot: true },
            ].map((stat) => (
              <div key={stat.label}>
                <label
                  style={{
                    fontFamily: 'Space Grotesk',
                    fontSize: '10px',
                    color: 'var(--color-outline)',
                    letterSpacing: '0.15em',
                    textTransform: 'uppercase',
                    display: 'block',
                    marginBottom: '0.25rem',
                  }}
                >
                  {stat.label}
                </label>
                <div
                  style={{
                    fontFamily: 'Space Grotesk',
                    fontSize: '13px',
                    fontWeight: 700,
                    color: 'var(--color-on-background)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.4rem',
                  }}
                >
                  {stat.dot && (
                    <span
                      style={{
                        width: '6px',
                        height: '6px',
                        borderRadius: '50%',
                        backgroundColor: 'var(--color-primary-container)',
                        display: 'inline-block',
                      }}
                    />
                  )}
                  {stat.value}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Corner accents */}
        <div style={{ position: 'absolute', top: 0, right: 0, padding: '1.5rem' }}>
          <div style={{ width: '2.5rem', height: '2.5rem', borderTop: '1px solid var(--color-outline-variant)', borderRight: '1px solid var(--color-outline-variant)' }} />
        </div>
        <div style={{ position: 'absolute', bottom: 0, left: 0, padding: '1.5rem' }}>
          <div style={{ width: '2.5rem', height: '2.5rem', borderBottom: '1px solid var(--color-outline-variant)', borderLeft: '1px solid var(--color-outline-variant)' }} />
        </div>
      </main>
    </>
  )
}
