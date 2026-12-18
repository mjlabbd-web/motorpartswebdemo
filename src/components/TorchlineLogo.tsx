interface TorchlineLogoProps {
  className?: string;
  markColor?: string;
  accentColor?: string;
}

export function TorchlineMark({
  className = 'w-6 h-6',
  markColor = 'currentColor',
  accentColor = '#C83E2B',
}: TorchlineLogoProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Machined outer hex-bevel shield */}
      <path
        d="M16 2L28 8.9V23.1L16 30L4 23.1V8.9L16 2Z"
        stroke={markColor}
        strokeWidth="2.2"
        strokeLinejoin="miter"
      />
      {/* Heavy billet T crossbar */}
      <path
        d="M9.5 11.2H22.5V14.4H17.6V23.2H14.4V14.4H9.5V11.2Z"
        fill={markColor}
      />
      {/* Precision diagonal spark-line cut */}
      <path
        d="M19.8 22.8L23.4 17.6"
        stroke={accentColor}
        strokeWidth="2.4"
        strokeLinecap="square"
      />
    </svg>
  );
}
