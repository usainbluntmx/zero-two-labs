'use client'

export default function StatusBar() {
    return (
        <header
            className="fixed top-0 right-0 z-40 flex h-12 items-center justify-between border-b px-6"
            style={{
                width: 'calc(100% - 16rem)',
                backgroundColor: 'rgba(19,19,19,0.7)',
                backdropFilter: 'blur(12px)',
                borderColor: 'var(--color-outline-variant)',
            }}
        >
            <div className="flex gap-8" style={{ paddingLeft: '2rem' }}>
                <span
                    style={{
                        fontFamily: 'Space Grotesk',
                        fontSize: '10px',
                        letterSpacing: '0.15em',
                        textTransform: 'uppercase',
                        color: 'var(--color-outline-variant)',
                    }}
                >
                    EVM: MAINNET
                </span>
                <span
                    style={{
                        fontFamily: 'Space Grotesk',
                        fontSize: '10px',
                        letterSpacing: '0.15em',
                        textTransform: 'uppercase',
                        color: '#00FF41',
                    }}
                >
                    STATUS: BUILDING<span className="cursor-blink">_</span>
                </span>
                <span
                    style={{
                        fontFamily: 'Space Grotesk',
                        fontSize: '10px',
                        letterSpacing: '0.15em',
                        textTransform: 'uppercase',
                        color: 'var(--color-outline-variant)',
                    }}
                >
                    NET: WEB3_ACTIVE
                </span>
            </div>

            <div className="flex gap-4">
                <span
                    className="material-symbols-outlined cursor-pointer transition-colors"
                    style={{ fontSize: '18px', color: 'var(--color-outline-variant)' }}
                    onMouseEnter={e => ((e.target as HTMLElement).style.color = '#00FF41')}
                    onMouseLeave={e => ((e.target as HTMLElement).style.color = 'var(--color-outline-variant)')}
                >
                    sensors
                </span>
                <span
                    className="material-symbols-outlined cursor-pointer transition-colors"
                    style={{ fontSize: '18px', color: 'var(--color-outline-variant)' }}
                    onMouseEnter={e => ((e.target as HTMLElement).style.color = '#00FF41')}
                    onMouseLeave={e => ((e.target as HTMLElement).style.color = 'var(--color-outline-variant)')}
                >
                    terminal
                </span>
            </div>
        </header>
    )
}