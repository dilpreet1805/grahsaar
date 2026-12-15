type LogoProps = {
    size?: number;
    animated?: boolean;
    className?: string;
    tone?: "default" | "onDark";
};

const PLANETS = 9;
const ORBIT = 34;

export default function Logo({ size = 64, animated = false, className = "", tone="default"}: LogoProps) {
    const dots = Array.from({ length: PLANETS }, (_, i) =>{
        const angle = (i / PLANETS) *2 * Math.PI - Math.PI / 2;
        return { cx: 50 + ORBIT * Math.cos(angle), cy: 50 + ORBIT * Math.sin(angle) };
    });

    const spin = animated
    ? "origin-center [transform-box:view-box] motion-safe:animate-orbit"
    : "";

    const onDark = tone === "onDark";
    const ringColor = onDark ? "var(--color-ivory)" : "var(--color-gold)";
    const dotColor = (i: number) => {
        if (onDark) return "var(--color-ivory)";
        return i === 0 ? "var(--color-brand)" : "var(--color-gold)";
    };

    return (
         <svg viewBox="0 0 100 100" width={size} height={size} role="img" aria-label="Grahsaar" className={className}>
            <circle cx="50" cy="50" r={ORBIT} fill="none" stroke={ringColor} strokeOpacity={onDark ? 0.45:0.35} />
            <g className={spin}>
                {dots.map((d, i) => (
                <circle key={i} cx={d.cx} cy={d.cy} r={i === 0 ? 4.5 : 3.2}
                    fill={dotColor(i)} />
                ))}
            </g>
            <circle cx="50" cy="50" r="14" fill="var(--color-gold)" />
            <circle cx="50" cy="50" r="9" fill="var(--color-gold-soft)" />
        </svg>
    );
};