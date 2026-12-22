export function ObjectScheme({ steps }: { steps: string[] }) {
  const height = 28 + steps.length * 56;
  return (
    <svg
      viewBox={`0 0 640 ${height}`}
      role="img"
      aria-label="Порядок работ по объекту"
      className="mt-6 h-auto w-full max-w-xl"
    >
      <rect x="0" y="0" width="640" height={height} rx="16" fill="#f7f7f8" />
      {steps.map((step, index) => {
        const y = 24 + index * 56;
        return (
          <g key={step}>
            {index < steps.length - 1 && (
              <line x1="36" y1={y + 28} x2="36" y2={y + 56} stroke="#f47a20" strokeWidth="2" />
            )}
            <circle cx="36" cy={y + 14} r="14" fill="#15171b" />
            <text x="36" y={y + 19} textAnchor="middle" fill="#fff" fontSize="12" fontWeight="700">
              {index + 1}
            </text>
            <text x="64" y={y + 19} fill="#15171b" fontSize="15" fontWeight="600">
              {step}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
