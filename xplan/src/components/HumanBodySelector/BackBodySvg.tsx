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
    part: 'back',
    d: 'M68 78 C58 85 55 100 52 118 L52 138 C52 148 58 155 65 158 L135 158 C142 155 148 148 148 138 L148 118 C145 100 142 85 132 78 Z M92 96 L108 96 M88 115 L112 115 M85 135 L115 135',
    label: '背部', labelX: 100, labelY: 118,
  },
  {
    part: 'shoulder',
    d: 'M55 80 C55 74 62 69 68 69 L72 69 L72 82 L65 82 L55 87 Z M128 69 L132 69 C138 69 145 74 145 80 L145 87 L128 82 Z',
    label: '肩部', labelX: 100, labelY: 50,
  },
  {
    part: 'arm',
    d: 'M62 80 L42 82 C32 84 28 100 28 118 L28 175 C28 190 32 205 38 205 L58 205 C62 205 64 195 64 185 L64 82 Z M158 80 L138 82 L136 82 L136 185 C136 195 138 205 142 205 L162 205 C168 205 172 190 172 175 L172 118 C172 100 168 84 158 80 Z',
    label: '手臂', labelX: 100, labelY: 258,
  },
  {
    part: 'core',
    d: 'M65 72 C75 64 90 60 100 60 C110 60 125 64 135 72 L140 80 L145 92 L145 110 L140 122 L135 132 L145 138 L145 152 L140 162 L128 178 L128 188 L128 192 C128 202 120 212 100 214 L100 342 C100 350 96 358 90 358 L110 358 C104 358 100 350 100 342 L100 214 C80 212 72 202 72 192 L72 178 L60 162 L55 152 L55 138 L65 132 L60 122 L55 110 L55 92 L60 80 L65 72 Z',
    label: '全身', labelX: 100, labelY: 290,
  },
  {
    part: 'leg',
    d: 'M75 188 C72 198 68 222 65 252 L60 302 C58 332 62 358 70 358 L95 358 C98 358 100 350 100 342 L100 214 Z M125 188 C128 198 132 222 135 252 L140 302 C142 332 138 358 130 358 L105 358 C102 358 100 350 100 342 L100 214 Z',
    label: '腿部', labelX: 100, labelY: 312,
  },
];

export default function BackBodySvg({ selectedParts, onToggle }: Props) {
  const headD = 'M80 32 C80 14 120 14 120 32 C120 47 118 54 100 57 C82 54 80 47 80 32 Z';
  const neckD = 'M93 57 L93 70 L107 70 L107 57 Z';

  return (
    <svg viewBox="0 0 200 400" width="100%" height="100%" style={{ overflow: 'visible' }}>
      <defs>
        <filter id="glow">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <line x1="50" y1="0" x2="50" y2="400" stroke="var(--border)" strokeWidth="0.3" />
      <line x1="150" y1="0" x2="150" y2="400" stroke="var(--border)" strokeWidth="0.3" />
      <line x1="0" y1="100" x2="200" y2="100" stroke="var(--border)" strokeWidth="0.3" />
      <line x1="0" y1="200" x2="200" y2="200" stroke="var(--border)" strokeWidth="0.3" />
      <line x1="0" y1="300" x2="200" y2="300" stroke="var(--border)" strokeWidth="0.3" />

      <path d={headD} fill="var(--surface-high)" stroke="var(--border)" strokeWidth="1" />
      <path d={neckD} fill="var(--surface-high)" stroke="var(--border)" strokeWidth="1" />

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
