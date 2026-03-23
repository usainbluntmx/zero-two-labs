export default function HeroNode() {
    return (
        <div className="relative mb-8 h-48 w-48 group">
            {/* Corner brackets */}
            <div
                className="absolute -top-3 -left-3 h-6 w-6 border-t-2 border-l-2"
                style={{ borderColor: 'var(--color-primary-container)' }}
            />
            <div
                className="absolute -bottom-3 -right-3 h-6 w-6 border-b-2 border-r-2"
                style={{ borderColor: 'var(--color-primary-container)' }}
            />

            <div
                className="relative flex h-full w-full items-center justify-center overflow-hidden border"
                style={{ borderColor: 'rgba(59,75,55,0.3)' }}
            >
                {/* Hexagonal node SVG */}
                <svg
                    viewBox="0 0 180 180"
                    className="h-32 w-32 opacity-80"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <polygon points="90,10 160,50 160,130 90,170 20,130 20,50" stroke="#00FF41" strokeWidth="1" fill="none" opacity="0.4" />
                    <polygon points="90,30 140,60 140,120 90,150 40,120 40,60" stroke="#00FF41" strokeWidth="0.5" fill="none" opacity="0.25" />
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

                {/* Data overlay */}
                <div
                    className="absolute top-3 right-3 space-y-0.5 text-right"
                    style={{
                        fontFamily: 'JetBrains Mono',
                        fontSize: '7px',
                        color: 'var(--color-primary)',
                    }}
                >
                    <div>EVM: OK</div>
                    <div>SOL: OK</div>
                    <div>ZK: RDY</div>
                </div>
            </div>
        </div>
    )
}