import StatusBar from '@/components/StatusBar'
import Sidebar from '@/components/Sidebar'

const techStack = [
  { name: 'EVM + SOLANA', status: 'STABLE' },
  { name: 'SOLIDITY_SYSTEM_LEVEL', status: 'OPTIMIZED' },
  { name: 'RUST_SYSTEM_LEVEL', status: 'SECURED' },
  { name: 'NODEJS + NEXTJS', status: 'SCALING' },
]

const tags = ['IPFS', 'WASM', 'GRPC', 'ANCHOR', 'VIEM', 'HARDHAT', 'AND MORE']

export default function WhoWeAre() {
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
            backgroundImage: 'radial-gradient(circle, #3b4b37 1px, transparent 1px)',
            backgroundSize: '40px 40px',
            opacity: 0.4,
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
          <section style={{ marginBottom: '3rem' }}>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '1rem', marginBottom: '0.5rem' }}>
              <span
                style={{
                  fontFamily: 'JetBrains Mono',
                  fontSize: '12px',
                  color: 'var(--color-primary-container)',
                  textTransform: 'uppercase',
                }}
              >
                [ DIRECTORY: root/who_we_are ]
              </span>
              <div style={{ height: '1px', flex: 1, backgroundColor: 'var(--color-outline-variant)' }} />
            </div>
            <h2
              style={{
                fontFamily: 'Space Grotesk',
                fontWeight: 900,
                fontSize: 'clamp(2.5rem, 6vw, 4rem)',
                letterSpacing: '-0.05em',
                color: 'var(--color-on-surface)',
                textTransform: 'uppercase',
                lineHeight: 0.9,
              }}
            >
              Sovereign<br />
              <span style={{ color: '#00FF41' }}>Architects</span>
            </h2>
          </section>

          {/* Bento grid */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(12, 1fr)',
              gap: '1.5rem',
            }}
          >
            {/* CORE_MISSION */}
            <div
              style={{
                gridColumn: 'span 7',
                border: '1px solid var(--color-outline-variant)',
                backgroundColor: '#1c1b1b',
                padding: '1.5rem',
                position: 'relative',
              }}
            >
              {/* Corner accents */}
              <div style={{ position: 'absolute', top: 0, left: 0, width: '8px', height: '8px', borderTop: '1px solid #00FF41', borderLeft: '1px solid #00FF41' }} />
              <div style={{ position: 'absolute', bottom: 0, right: 0, width: '8px', height: '8px', borderBottom: '1px solid #00FF41', borderRight: '1px solid #00FF41' }} />

              <h3
                style={{
                  fontFamily: 'Space Grotesk',
                  fontWeight: 700,
                  fontSize: '18px',
                  marginBottom: '1.5rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  textTransform: 'uppercase',
                }}
              >
                <span className="material-symbols-outlined" style={{ color: '#00FF41' }}>hub</span>
                CORE_MISSION
              </h3>

              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '1rem',
                  fontFamily: 'JetBrains Mono',
                  fontSize: '13px',
                  lineHeight: 1.7,
                  color: 'var(--color-on-surface-variant)',
                }}
              >
                <p>
                  ZERO_TWO_LABS is a technical studio dedicated to the development of{' '}
                  <span style={{ color: '#00FF41' }}>BLOCKCHAIN_INFRASTRUCTURE</span> and Web3 solutions
                  that are production-ready for the Latin American ecosystem and beyond.
                </p>
                <p>
                  We build smart contracts, open-source SDKs and dApps with a focus on
                  user experience. Our mandate: make the{' '}
                  <span style={{ color: '#00FF41' }}>ONCHAIN</span> ecosystem accessible, robust and sovereign.
                </p>

                <div
                  style={{
                    paddingTop: '1rem',
                    borderTop: '1px solid var(--color-outline-variant)',
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: '1rem',
                    marginTop: '0.5rem',
                  }}
                >
                  <div>
                    <span
                      style={{
                        display: 'block',
                        fontFamily: 'Space Grotesk',
                        fontSize: '10px',
                        color: 'var(--color-outline)',
                        textTransform: 'uppercase',
                        letterSpacing: '0.15em',
                        marginBottom: '4px',
                      }}
                    >
                      Status
                    </span>
                    <span style={{ fontFamily: 'JetBrains Mono', fontSize: '11px', color: '#00FF41' }}>
                      OPERATIONAL
                    </span>
                  </div>
                  <div>
                    <span
                      style={{
                        display: 'block',
                        fontFamily: 'Space Grotesk',
                        fontSize: '10px',
                        color: 'var(--color-outline)',
                        textTransform: 'uppercase',
                        letterSpacing: '0.15em',
                        marginBottom: '4px',
                      }}
                    >
                      Focus
                    </span>
                    <span style={{ fontFamily: 'JetBrains Mono', fontSize: '11px', color: '#00FF41' }}>
                      EVM + SOLANA
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* TECH_STACK */}
            <div
              style={{
                gridColumn: 'span 5',
                border: '1px solid var(--color-outline-variant)',
                backgroundColor: '#1c1b1b',
                padding: '1.5rem',
              }}
            >
              <h3
                style={{
                  fontFamily: 'Space Grotesk',
                  fontWeight: 700,
                  fontSize: '18px',
                  marginBottom: '1.5rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  textTransform: 'uppercase',
                }}
              >
                <span className="material-symbols-outlined" style={{ color: '#00FF41' }}>data_object</span>
                TECH_STACK
              </h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {techStack.map((item) => (
                  <div
                    key={item.name}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      backgroundColor: '#353534',
                      padding: '0.75rem',
                      borderLeft: '2px solid #00FF41',
                    }}
                  >
                    <span style={{ fontFamily: 'JetBrains Mono', fontSize: '12px', letterSpacing: '-0.02em' }}>
                      {item.name}
                    </span>
                    <span
                      style={{
                        fontFamily: 'Space Grotesk',
                        fontSize: '10px',
                        color: 'var(--color-outline)',
                        textTransform: 'uppercase',
                        letterSpacing: '0.1em',
                      }}
                    >
                      {item.status}
                    </span>
                  </div>
                ))}
              </div>

              <div style={{ marginTop: '1.5rem', display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {tags.map((tag) => (
                  <span
                    key={tag}
                    style={{
                      padding: '0.2rem 0.5rem',
                      backgroundColor: '#201f1f',
                      border: '1px solid var(--color-outline-variant)',
                      fontFamily: 'JetBrains Mono',
                      fontSize: '10px',
                      color: 'var(--color-outline)',
                      textTransform: 'uppercase',
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Footer metadata */}
          <footer
            style={{
              marginTop: '4rem',
              paddingTop: '2rem',
              borderTop: '1px solid var(--color-outline-variant)',
              display: 'flex',
              justifyContent: 'space-between',
              fontFamily: 'JetBrains Mono',
              fontSize: '10px',
              color: 'var(--color-outline)',
              textTransform: 'uppercase',
              letterSpacing: '0.2em',
            }}
          >
            <span>PROPERTY_OF_ZERO_TWO_LABS // © 2025</span>
            <div style={{ display: 'flex', gap: '1.5rem' }}>
              <span>LATAM_BASED</span>
              <span>OPEN_SOURCE</span>
              <span>WEB3_NATIVE</span>
            </div>
          </footer>
        </div>
      </main>
    </>
  )
}
