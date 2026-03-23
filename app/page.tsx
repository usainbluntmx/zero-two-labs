import StatusBar from '@/components/StatusBar'
import Sidebar from '@/components/Sidebar'
import HeroNode from '@/components/HeroNode'

export default function Home() {
  return (
    <>
      <StatusBar />
      <Sidebar />

      <main className="main-canvas">
        {/* Background */}
        <div className="absolute inset-0 grid-bg" style={{ opacity: 0.2 }} />
        <div className="absolute inset-0 scanline-overlay" />

        {/* Vertical label — hidden on mobile */}
        <div className="vertical-label">
          ZERO_TWO_LABS // EVM + SOLANA // WEB3_INFRA
        </div>

        {/* TX Throughput */}
        <div className="throughput-indicator">
          <div style={{
            fontFamily: 'Space Grotesk',
            fontSize: '11px',
            color: '#00FF41',
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            marginBottom: '0.5rem',
          }}>
            TX_THROUGHPUT
          </div>
          <div style={{
            position: 'relative',
            height: '4px',
            width: '10rem',
            overflow: 'hidden',
            backgroundColor: '#2a2a2a',
          }}>
            <div style={{
              position: 'absolute', top: 0, left: 0, height: '100%', width: '75%',
              backgroundColor: '#00FF41', boxShadow: '0 0 10px #00FF41',
            }} />
            <div className="scan-bar" style={{
              position: 'absolute', top: 0, left: 0, height: '100%', width: '2rem',
              backgroundColor: 'rgba(255,255,255,0.2)', filter: 'blur(2px)',
            }} />
          </div>
        </div>

        {/* Hero */}
        <div className="hero-content">
          <div style={{ marginBottom: '1.5rem' }}>
            <HeroNode />
          </div>

          <h2 className="hero-headline">
            BUILD <span style={{ color: '#00FF41' }}>ONCHAIN.</span>
          </h2>

          <p className="hero-subtext">
            Zero Two Labs diseña y desarrolla{' '}
            <span style={{ color: '#00FF41' }}>infraestructura blockchain</span>{' '}
            y soluciones Web3 para el siguiente ciclo.
          </p>
          <p className="hero-subtext" style={{ marginBottom: '3rem' }}>
            Smart contracts auditados. SDKs open-source. Arquitectura soberana.
          </p>

          {/* Stats */}
          <div className="stats-row">
            {[
              { label: 'Chains Soportadas', value: 'EVM + SOLANA', dot: false },
              { label: 'Stack Principal',   value: 'SOLIDITY · RUST', dot: false },
              { label: 'Studio Status',     value: 'OPEN_FOR_WORK', dot: true },
            ].map((stat) => (
              <div key={stat.label} style={{ textAlign: 'center' }}>
                <label style={{
                  fontFamily: 'Space Grotesk',
                  fontSize: '11px',
                  color: '#84967e',
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  display: 'block',
                  marginBottom: '0.3rem',
                }}>
                  {stat.label}
                </label>
                <div style={{
                  fontFamily: 'Space Grotesk',
                  fontSize: '14px',
                  fontWeight: 700,
                  color: '#e5e2e1',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.4rem',
                }}>
                  {stat.dot && (
                    <span style={{
                      width: '7px', height: '7px', borderRadius: '50%',
                      backgroundColor: '#00FF41', display: 'inline-block',
                    }} />
                  )}
                  {stat.value}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Corner accents */}
        <div style={{ position: 'absolute', top: 0, right: 0, padding: '1.5rem' }}>
          <div style={{ width: '2.5rem', height: '2.5rem', borderTop: '1px solid #3b4b37', borderRight: '1px solid #3b4b37' }} />
        </div>
        <div style={{ position: 'absolute', bottom: 0, left: 0, padding: '1.5rem' }}>
          <div style={{ width: '2.5rem', height: '2.5rem', borderBottom: '1px solid #3b4b37', borderLeft: '1px solid #3b4b37' }} />
        </div>
      </main>

      <style>{`
        .main-canvas {
          margin-left: 16rem;
          min-height: 100vh;
          position: relative;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          padding: 5rem 2rem 3rem;
        }
        .hero-content {
          position: relative;
          z-index: 10;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          width: 100%;
          max-width: 52rem;
        }
        .hero-headline {
          font-family: 'Space Grotesk';
          font-weight: 900;
          font-size: clamp(2.8rem, 8vw, 5.5rem);
          letter-spacing: -0.05em;
          color: #e5e2e1;
          line-height: 0.9;
          margin-bottom: 1.5rem;
          white-space: nowrap;
        }
        .hero-subtext {
          font-family: 'JetBrains Mono', monospace;
          font-size: clamp(13px, 1.8vw, 15px);
          color: #b9ccb2;
          max-width: 34rem;
          line-height: 1.7;
          margin-bottom: 0.5rem;
        }
        .stats-row {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.5rem;
          width: 100%;
          max-width: 40rem;
          border-top: 1px solid rgba(59,75,55,0.4);
          padding-top: 1.5rem;
        }
        .vertical-label {
          position: absolute;
          top: 6rem;
          left: 3rem;
          font-family: 'JetBrains Mono', monospace;
          font-size: 9px;
          color: #84967e;
          letter-spacing: 0.4em;
          text-transform: uppercase;
          opacity: 0.4;
          writing-mode: vertical-lr;
        }
        .throughput-indicator {
          position: absolute;
          bottom: 3rem;
          right: 3rem;
          text-align: right;
        }
        @media (max-width: 768px) {
          .main-canvas {
            margin-left: 0 !important;
            padding: 5rem 1.5rem 3rem;
          }
          .hero-headline {
            white-space: normal;
            font-size: clamp(2.4rem, 12vw, 3.5rem);
          }
          .stats-row {
            grid-template-columns: 1fr;
            gap: 1.2rem;
            max-width: 100%;
          }
          .vertical-label   { display: none; }
          .throughput-indicator { display: none; }
        }
      `}</style>
    </>
  )
}
