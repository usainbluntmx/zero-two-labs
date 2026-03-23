import StatusBar from '@/components/StatusBar'
import Sidebar from '@/components/Sidebar'

const techStack = [
  { name: 'ETHEREUM_L1_L2',        status: 'STABLE'    },
  { name: 'RUST_SYSTEM_LEVEL',      status: 'OPTIMIZED' },
  { name: 'SOLIDITY_SECURITY',      status: 'AUDITED'   },
  { name: 'ZERO-KNOWLEDGE_PROOFS',  status: 'SCALING'   },
]

const tags = ['IPFS', 'P2P', 'WASM', 'GRPC', 'ANCHOR', 'VIEM', 'HARDHAT', 'FOUNDRY']

export default function WhoWeAre() {
  return (
    <>
      <StatusBar />
      <Sidebar />

      <main className="about-canvas">
        {/* Dot grid */}
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: 'radial-gradient(circle, #3b4b37 1px, transparent 1px)',
          backgroundSize: '40px 40px', opacity: 0.4, pointerEvents: 'none',
        }} />
        <div className="scanline-overlay" style={{ position: 'absolute', inset: 0, zIndex: 1, pointerEvents: 'none' }} />

        <div className="about-inner">
          {/* Header */}
          <section style={{ marginBottom: '2.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '1rem', marginBottom: '0.75rem' }}>
              <span style={{
                fontFamily: 'JetBrains Mono', fontSize: '13px',
                color: '#00FF41', textTransform: 'uppercase',
              }}>
                [ DIRECTORY: root/who_we_are ]
              </span>
              <div style={{ height: '1px', flex: 1, backgroundColor: '#3b4b37' }} />
            </div>
            <h2 style={{
              fontFamily: 'Space Grotesk', fontWeight: 900,
              fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
              letterSpacing: '-0.05em', color: '#e5e2e1',
              textTransform: 'uppercase', lineHeight: 0.9,
            }}>
              Sovereign<br />
              <span style={{ color: '#00FF41' }}>Architects.</span>
            </h2>
          </section>

          {/* Bento grid */}
          <div className="about-grid">
            {/* CORE_MISSION */}
            <div className="card card--mission">
              <div style={{ position: 'absolute', top: 0, left: 0, width: '8px', height: '8px', borderTop: '1px solid #00FF41', borderLeft: '1px solid #00FF41' }} />
              <div style={{ position: 'absolute', bottom: 0, right: 0, width: '8px', height: '8px', borderBottom: '1px solid #00FF41', borderRight: '1px solid #00FF41' }} />

              <h3 className="card-title">
                <span className="material-symbols-outlined" style={{ color: '#00FF41' }}>hub</span>
                CORE_MISSION
              </h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', fontFamily: 'JetBrains Mono', fontSize: '14px', lineHeight: 1.7, color: '#b9ccb2' }}>
                <p>
                  ZERO_TWO_LABS es un estudio técnico dedicado al desarrollo de{' '}
                  <span style={{ color: '#00FF41' }}>INFRAESTRUCTURA_BLOCKCHAIN</span> y soluciones Web3
                  production-ready para el ecosistema LATAM y más allá.
                </p>
                <p>
                  Construimos smart contracts auditados, SDKs open-source y dApps con foco en
                  experiencia de usuario. Nuestro mandato: hacer que{' '}
                  <span style={{ color: '#00FF41' }}>ONCHAIN</span> sea accesible, robusto y soberano.
                </p>
                <div style={{
                  paddingTop: '1rem', borderTop: '1px solid #3b4b37',
                  display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginTop: '0.5rem',
                }}>
                  {[
                    { label: 'Status', value: 'OPERATIONAL' },
                    { label: 'Focus',  value: 'EVM + SOLANA' },
                  ].map((s) => (
                    <div key={s.label}>
                      <span style={{ display: 'block', fontFamily: 'Space Grotesk', fontSize: '11px', color: '#84967e', textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: '4px' }}>
                        {s.label}
                      </span>
                      <span style={{ fontFamily: 'JetBrains Mono', fontSize: '13px', color: '#00FF41' }}>
                        {s.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* TECH_STACK */}
            <div className="card card--stack">
              <h3 className="card-title">
                <span className="material-symbols-outlined" style={{ color: '#00FF41' }}>data_object</span>
                TECH_STACK
              </h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {techStack.map((item) => (
                  <div key={item.name} style={{
                    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                    backgroundColor: '#353534', padding: '0.85rem', borderLeft: '2px solid #00FF41',
                  }}>
                    <span style={{ fontFamily: 'JetBrains Mono', fontSize: '13px' }}>{item.name}</span>
                    <span style={{ fontFamily: 'Space Grotesk', fontSize: '11px', color: '#84967e', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                      {item.status}
                    </span>
                  </div>
                ))}
              </div>

              <div style={{ marginTop: '1.5rem', display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {tags.map((tag) => (
                  <span key={tag} style={{
                    padding: '0.25rem 0.6rem', backgroundColor: '#201f1f',
                    border: '1px solid #3b4b37', fontFamily: 'JetBrains Mono',
                    fontSize: '11px', color: '#84967e', textTransform: 'uppercase',
                  }}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Footer */}
          <footer style={{
            marginTop: '3rem', paddingTop: '1.5rem',
            borderTop: '1px solid #3b4b37',
            display: 'flex', flexWrap: 'wrap', gap: '1rem',
            justifyContent: 'space-between',
            fontFamily: 'JetBrains Mono', fontSize: '11px',
            color: '#84967e', textTransform: 'uppercase', letterSpacing: '0.2em',
          }}>
            <span>PROPERTY_OF_ZERO_TWO_LABS // © 2025</span>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.5rem' }}>
              <span>LATAM_BASED</span>
              <span>OPEN_SOURCE</span>
              <span>WEB3_NATIVE</span>
            </div>
          </footer>
        </div>
      </main>

      <style>{`
        .about-canvas {
          margin-left: 16rem;
          margin-top: 3rem;
          min-height: 100vh;
          position: relative;
          overflow: hidden;
          padding: 2rem;
        }
        .about-inner {
          position: relative;
          z-index: 2;
          max-width: 72rem;
          margin: 0 auto;
        }
        .about-grid {
          display: grid;
          grid-template-columns: 7fr 5fr;
          gap: 1.5rem;
        }
        .card {
          border: 1px solid #3b4b37;
          background-color: #1c1b1b;
          padding: 1.75rem;
          position: relative;
        }
        .card-title {
          font-family: 'Space Grotesk';
          font-weight: 700;
          font-size: 17px;
          margin-bottom: 1.5rem;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          text-transform: uppercase;
          color: #e5e2e1;
        }
        @media (max-width: 768px) {
          .about-canvas {
            margin-left: 0 !important;
            padding: 5rem 1.25rem 2rem;
          }
          .about-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </>
  )
}
