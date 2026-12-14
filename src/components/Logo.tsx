type LogoProps = {
    size?: number;
    animated?: boolean;
    className?: string;
};

const PLANETS = 9;
const ORBIT = 34;

export default function Logo({ size = 64, animated = false, className = ""}: LogoProps) {
    const dots = Array.from({ length: PLANETS }, (_, i) =>{
        const angle = (i / PLANETS) *2 * Math.PI - Math.PI / 2;
        return { cx: 50 + ORBIT * Math.cos(angle), cy: 50 + ORBIT * Math.sin(angle) };
    });

    const spin = animated
    ? "origin-center [transform-box:view-box] motion-safe:animate-orbit"
    : "";

    return (
         <svg viewBox="0 0 100 100" width={size} height={size} role="img" aria-label="Grahsaar" className={className}>
            <circle cx="50" cy="50" r={ORBIT} fill="none" stroke="var(--color-gold)" strokeOpacity="0.35" />
            <g className={spin}>
                {dots.map((d, i) => (
                <circle key={i} cx={d.cx} cy={d.cy} r={i === 0 ? 4.5 : 3.2}
                    fill={i === 0 ? "var(--color-brand)" : "var(--color-gold)"} />
                ))}
            </g>
            <circle cx="50" cy="50" r="14" fill="var(--color-gold)" />
            <circle cx="50" cy="50" r="9" fill="var(--color-gold-soft)" />
        </svg>
    );
};