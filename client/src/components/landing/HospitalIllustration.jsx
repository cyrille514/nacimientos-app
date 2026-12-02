const WING_ROWS = [252, 296, 340]
const TOWER_ROWS = [196, 238, 280]

// Ilustración vectorial de la fachada de un hospital, con los colores de la marca
export default function HospitalIllustration({ className = '' }) {
  return (
    <svg
      viewBox="0 0 640 480"
      role="img"
      aria-label="Ilustración de la fachada de un hospital"
      preserveAspectRatio="xMidYMid slice"
      className={className}
    >
      {/* Cielo */}
      <rect width="640" height="480" fill="#ccfbf1" />
      <circle cx="520" cy="104" r="64" fill="#f0fdfa" />
      <ellipse cx="120" cy="92" rx="48" ry="14" fill="#ffffff" opacity="0.85" />
      <ellipse cx="160" cy="78" rx="32" ry="12" fill="#ffffff" opacity="0.85" />

      {/* Suelo y camino de entrada */}
      <rect y="384" width="640" height="96" fill="#99f6e4" />
      <polygon points="284,384 356,384 404,480 236,480" fill="#f0fdfa" />

      {/* Árboles */}
      <rect x="24" y="352" width="8" height="32" fill="#115e59" />
      <circle cx="28" cy="332" r="30" fill="#2dd4bf" />
      <rect x="608" y="352" width="8" height="32" fill="#115e59" />
      <circle cx="612" cy="332" r="30" fill="#2dd4bf" />

      {/* Ala izquierda */}
      <rect x="56" y="232" width="184" height="152" fill="#ffffff" />
      <rect x="48" y="222" width="200" height="12" rx="3" fill="#0f766e" />
      {WING_ROWS.flatMap((y) =>
        [72, 120, 168].map((x) => (
          <rect key={`l-${x}-${y}`} x={x} y={y} width="40" height="26" rx="3" fill="#99f6e4" />
        ))
      )}

      {/* Ala derecha */}
      <rect x="400" y="232" width="184" height="152" fill="#ffffff" />
      <rect x="392" y="222" width="200" height="12" rx="3" fill="#0f766e" />
      {WING_ROWS.flatMap((y) =>
        [432, 480, 528].map((x) => (
          <rect key={`r-${x}-${y}`} x={x} y={y} width="40" height="26" rx="3" fill="#99f6e4" />
        ))
      )}

      {/* Torre central */}
      <rect x="232" y="96" width="176" height="288" fill="#ffffff" />
      <rect x="392" y="104" width="16" height="280" fill="#0f766e" opacity="0.08" />
      <rect x="224" y="88" width="192" height="16" rx="4" fill="#115e59" />

      {/* Cruz del hospital */}
      <rect x="290" y="116" width="60" height="60" rx="10" fill="#0f766e" />
      <rect x="315" y="126" width="10" height="40" fill="#ffffff" />
      <rect x="300" y="141" width="40" height="10" fill="#ffffff" />

      {/* Ventanas de la torre */}
      {TOWER_ROWS.flatMap((y) =>
        [250, 302, 354].map((x) => (
          <rect key={`t-${x}-${y}`} x={x} y={y} width="36" height="28" rx="3" fill="#99f6e4" />
        ))
      )}

      {/* Entrada */}
      <rect x="268" y="318" width="104" height="10" rx="3" fill="#0f766e" />
      <rect x="288" y="330" width="64" height="54" rx="4" fill="#115e59" />
      <rect x="294" y="336" width="24" height="48" fill="#ccfbf1" opacity="0.5" />
      <rect x="322" y="336" width="24" height="48" fill="#ccfbf1" opacity="0.5" />
    </svg>
  )
}
