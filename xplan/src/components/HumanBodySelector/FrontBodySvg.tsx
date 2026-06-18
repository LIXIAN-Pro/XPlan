import type { BodyPart } from './types';

interface Props {
  selectedParts: BodyPart[];
  onToggle: (part: BodyPart) => void;
}

interface PartDef {
  part: BodyPart;
  d: string;
  label: string;
  labelX: number;
  labelY: number;
}

const parts: PartDef[] = [
  {
    part: 'chest',
    d: 'M72 78 C62 85 55 100 55 115 L55 135 C55 142 60 145 65 145 L135 145 C140 145 145 140 145 135 L145 112 C145 98 138 85 128 78 Z',
    label: '胸部', labelX: 100, labelY: 115,
  },
  {
    part: 'shoulder',
    d: 'M55 78 C55 72 62 68 68 68 L72 68 L72 80 L65 80 L55 85 Z M128 68 L132 68 C138 68 145 72 145 78 L145 85 L128 80 Z',
    label: '肩部', labelX: 100, labelY: 48,
  },
  {
    part: 'arm',
    d: 'M62 78 L42 80 C32 82 28 98 28 115 L28 170 C28 185 32 200 38 200 L58 200 C62 200 64 190 64 180 L64 80 Z M158 78 L138 80 L136 80 L136 180 C136 190 138 200 142 200 L162 200 C168 200 172 185 172 170 L172 115 C172 98 168 82 158 78 Z',
    label: '手臂', labelX: 100, labelY: 252,
  },
  {
    part: 'abs',
    d: 'M75 148 L72 128 C72 118 72 112 78 105 L82 98 C84 95 88 92 92 90 L100 88 L108 90 C112 92 116 95 118 98 L122 105 C128 112 128 118 128 128 L125 148 Z M94 105 L106 105 M92 118 L108 118 M90 132 L110 132',
    label: '腹部', labelX: 100, labelY: 168,
  },
  {
    part: 'core',
    d: 'M65 70 C75 62 90 58 100 58 C110 58 125 62 135 70 L140 78 L145 90 L145 108 L140 120 L135 130 L145 135 L145 150 L140 160 L128 175 L128 185 L128 190 C128 200 120 210 100 212 L100 340 C100 348 96 355 90 355 L110 355 C104 355 100 348 100 340 L100 212 C80 210 72 200 72 190 L72 175 L60 160 L55 150 L55 135 L65 130 L60 120 L55 108 L55 90 L60 78 L65 70 Z',
    label: '全身', labelX: 100, labelY: 288,
  },
  {
    part: 'leg',
    d: 'M75 185 C72 195 68 220 65 250 L60 300 C58 330 62 355 70 355 L95 355 C98 355 100 348 100 340 L100 212 Z M125 185 C128 195 132 220 135 250 L140 300 C142 330 138 355 130 355 L105 355 C102 355 100 348 100 340 L100 212 Z',
    label: '腿部', labelX: 100, labelY: 310,
  },
];

export default function FrontBodySvg({ selectedParts, onToggle }: Props) {
  const headD = 'M80 30 C80 12 120 12 120 30 C120 45 118 52 100 55 C82 52 80 45 80 30 Z';
  const neckD = 'M93 55 L93 68 L107 68 L107 55 Z';

  return (
    <svg viewBox="0 0 200 400" width="100%" height="100%" style={{ overflow: 'visible' }}>
      {/* Background grid lines for tech feel */}
      <defs>
        <filter id="glow">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Tech grid lines */}
      <line x1="50" y1="0" x2="50" y2="400" stroke="var(--border)" strokeWidth="0.3" />
      <line x1="150" y1="0" x2="150" y2="400" stroke="var(--border)" strokeWidth="0.3" />
      <line x1="0" y1="100" x2="200" y2="100" stroke="var(--border)" strokeWidth="0.3" />
      <line x1="0" y1="200" x2="200" y2="200" stroke="var(--border)" strokeWidth="0.3" />
      <line x1="0" y1="300" x2="200" y2="300" stroke="var(--border)" strokeWidth="0.3" />

      {/* Head */}
      <path d={headD} fill="var(--surface-high)" stroke="var(--border)" strokeWidth="1" />
      {/* Neck */}
      <path d={neckD} fill="var(--surface-high)" stroke="var(--border)" strokeWidth="1" />

      {/* Body parts */}
      {parts.map(({ part, d }) => {
        const active = selectedParts.includes(part);
        return (
          <path
            key={part}
            d={d}
            fill={active ? 'var(--accent-dim-strong)' : 'var(--surface-high)'}
            stroke={active ? 'var(--accent)' : 'var(--border)'}
            strokeWidth={active ? 1.5 : 0.8}
            filter={active ? 'url(#glow)' : undefined}
            style={{ cursor: 'pointer', transition: 'all 0.3s ease' }}
            onClick={() => onToggle(part)}
          />
        );
      })}

      {/* Labels */}
      {parts.map(({ part, label, labelX, labelY }) => {
        const active = selectedParts.includes(part);
        return (
          <text
            key={`l-${part}`}
            x={labelX}
            y={labelY}
            textAnchor="middle"
            fill={active ? 'var(--accent)' : 'var(--text-tertiary)'}
            fontSize="8"
            fontWeight={active ? 'bold' : 'normal'}
            style={{ pointerEvents: 'none', transition: 'all 0.3s ease' }}
          >
            {label}
          </text>
        );
      })}
    </svg>
  );
}
