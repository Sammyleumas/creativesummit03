import { useId } from 'react';

interface BrandLogoProps {
  className?: string;
  title?: string;
}

export function BrandLogo({
  className = 'h-9 w-9',
  title = 'Creative Summit 3.0 logo',
}: BrandLogoProps) {
  const rawId = useId();
  const gradId = `ng-brand-grad-${rawId.replace(/:/g, '')}`;

  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label={title}
    >
      <defs>
        <linearGradient
          id={gradId}
          x1="18"
          y1="96"
          x2="98"
          y2="24"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#00044F" />
          <stop offset="48%" stopColor="#005AC6" />
          <stop offset="100%" stopColor="#00A6FF" />
        </linearGradient>
      </defs>

      {/* Teardrop / right-pointing play-pin mark */}
      <path
        d="M80.7 29.3 A41 41 0 1 0 80.7 90.7 L110.2 60 Z"
        fill={`url(#${gradId})`}
      />

      {/* Connected white geometric NG monogram */}
      {/* N left vertical stem */}
      <rect x="27" y="38.5" width="8.5" height="39.5" rx="0.5" fill="#FFFFFF" />

      {/* N top diagonal joining smoothly into G lower arc */}
      <path
        d="M27 38.5 H36.2 L55.5 76.2 L47.2 80.5 L31.2 49.2 Z"
        fill="#FFFFFF"
      />

      {/* G sweeping arc + top bar + crossbar + descending stem */}
      <path
        d="M72.5 47 V38.5 H64 C49.5 38.5 39 48.2 39 61.5 C39 75.2 49.8 84.5 64.5 84.5 H68.5 V91 H76.8 V57.5 H57 V65.5 H68.3 V76 C66.8 76.3 65.4 76.5 64 76.5 C54.5 76.5 47.6 70.6 47.6 61.5 C47.6 52.8 54.4 47 64 47 H72.5 Z"
        fill="#FFFFFF"
      />

      {/* Summit Yellow dot accent */}
      <circle cx="84.5" cy="45.5" r="5.3" fill="#FFDF00" />
    </svg>
  );
}
