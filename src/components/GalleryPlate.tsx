interface GalleryPlateProps {
  variant: 'fourier' | 'voronoi' | 'topology' | 'lattice';
}

export function GalleryPlate({ variant }: GalleryPlateProps) {
  if (variant === 'fourier') {
    return (
      <svg
        viewBox="0 0 400 300"
        role="img"
        aria-label="Harmonic Fourier partial sum wave diagram"
        className="h-full w-full bg-[#EEF1F5] text-[#12161F] dark:bg-[#141923] dark:text-[#F1F4F9]"
      >
        <defs>
          <pattern id="f-grid" width="25" height="25" patternUnits="userSpaceOnUse">
            <path d="M 25 0 L 0 0 0 25" fill="none" stroke="currentColor" strokeOpacity="0.08" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="400" height="300" fill="url(#f-grid)" />
        <line x1="24" y1="150" x2="376" y2="150" stroke="currentColor" strokeOpacity="0.25" strokeWidth="1.2" />
        <line x1="200" y1="24" x2="200" y2="276" stroke="currentColor" strokeOpacity="0.25" strokeWidth="1.2" />
        <path
          d="M 24 150 Q 68 70 112 150 T 200 150 T 288 150 T 376 150"
          fill="none"
          stroke="#94A3B8"
          strokeWidth="1.5"
          strokeDasharray="4 4"
        />
        <path
          d="M 24 150 C 46 95, 68 75, 90 120 C 102 145, 112 155, 134 195 C 156 230, 178 190, 200 150 C 222 110, 244 70, 266 105 C 288 145, 298 155, 320 190 C 342 225, 358 185, 376 150"
          fill="none"
          stroke="#1D4ED8"
          strokeWidth="2.8"
        />
        <circle cx="90" cy="120" r="4" fill="#D97706" />
        <circle cx="200" cy="150" r="4.5" fill="#1D4ED8" />
        <circle cx="266" cy="105" r="4" fill="#D97706" />
      </svg>
    );
  }

  if (variant === 'voronoi') {
    return (
      <svg
        viewBox="0 0 400 300"
        role="img"
        aria-label="Voronoi spatial tessellation diagram"
        className="h-full w-full bg-[#EEF1F5] text-[#12161F] dark:bg-[#141923] dark:text-[#F1F4F9]"
      >
        <polygon points="30,30 175,30 140,145 30,130" fill="#1D4ED8" fillOpacity="0.08" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.5" />
        <polygon points="175,30 370,30 370,120 250,155 140,145" fill="#115E59" fillOpacity="0.08" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.5" />
        <polygon points="30,130 140,145 190,270 30,270" fill="#D97706" fillOpacity="0.08" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.5" />
        <polygon points="140,145 250,155 370,120 370,270 190,270" fill="none" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.5" />
        {[
          [98, 86],
          [265, 82],
          [95, 210],
          [258, 212],
          [190, 148],
        ].map(([cx, cy], i) => (
          <g key={i}>
            <circle cx={cx} cy={cy} r="5" fill="#1D4ED8" />
            <circle cx={cx} cy={cy} r="14" fill="none" stroke="#1D4ED8" strokeOpacity="0.35" strokeDasharray="3 3" />
          </g>
        ))}
      </svg>
    );
  }

  if (variant === 'topology') {
    return (
      <svg
        viewBox="0 0 400 300"
        role="img"
        aria-label="Vector field topology contour diagram"
        className="h-full w-full bg-[#EEF1F5] text-[#12161F] dark:bg-[#141923] dark:text-[#F1F4F9]"
      >
        {[26, 48, 72, 98, 126].map((r, i) => (
          <ellipse
            key={r}
            cx="200"
            cy="150"
            rx={r * 1.35}
            ry={r * 0.85}
            transform={`rotate(${-14 + i * 3} 200 150)`}
            fill="none"
            stroke={i === 2 ? '#1D4ED8' : 'currentColor'}
            strokeOpacity={i === 2 ? 0.85 : 0.25}
            strokeWidth={i === 2 ? 2.2 : 1.2}
          />
        ))}
        <circle cx="200" cy="150" r="5" fill="#D97706" />
        <line x1="60" y1="240" x2="340" y2="60" stroke="#1D4ED8" strokeOpacity="0.45" strokeWidth="1.5" strokeDasharray="5 4" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 400 300"
      role="img"
      aria-label="Graph adjacency lattice diagram"
      className="h-full w-full bg-[#EEF1F5] text-[#12161F] dark:bg-[#141923] dark:text-[#F1F4F9]"
    >
      {[
        [80, 75, 200, 65],
        [200, 65, 320, 95],
        [80, 75, 130, 195],
        [130, 195, 255, 225],
        [200, 65, 255, 225],
        [320, 95, 255, 225],
        [80, 75, 255, 225],
        [200, 65, 130, 195],
      ].map(([x1, y1, x2, y2], idx) => (
        <line
          key={idx}
          x1={x1}
          y1={y1}
          x2={x2}
          y2={y2}
          stroke={idx < 4 ? '#1D4ED8' : 'currentColor'}
          strokeOpacity={idx < 4 ? 0.85 : 0.22}
          strokeWidth={idx < 4 ? 2.4 : 1.2}
        />
      ))}
      {[
        [80, 75],
        [200, 65],
        [320, 95],
        [130, 195],
        [255, 225],
      ].map(([cx, cy], idx) => (
        <circle
          key={idx}
          cx={cx}
          cy={cy}
          r="7"
          fill={idx % 2 === 0 ? '#1D4ED8' : '#D97706'}
          stroke="#FFFFFF"
          strokeWidth="2"
        />
      ))}
    </svg>
  );
}
