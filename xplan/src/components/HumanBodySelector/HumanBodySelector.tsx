import { useState } from 'react';
import FrontBodySvg from './FrontBodySvg';
import BackBodySvg from './BackBodySvg';
import type { BodyPart } from './types';
import styles from './HumanBodySelector.module.css';

interface Props {
  selectedParts: BodyPart[];
  onToggle: (part: BodyPart) => void;
}

const PART_POSITIONS: { part: BodyPart; label: string; x: number; y: number; anchorCx: number; anchorCy: number; side: 'left' | 'right' }[] = [
  { part: 'chest', label: '胸部', x: 105, y: 38, anchorCx: 100, anchorCy: 90, side: 'right' },
  { part: 'shoulder', label: '肩部', x: 180, y: 60, anchorCx: 142, anchorCy: 72, side: 'right' },
  { part: 'arm', label: '手臂', x: 180, y: 140, anchorCx: 160, anchorCy: 140, side: 'right' },
  { part: 'leg', label: '腿部', x: 180, y: 270, anchorCx: 135, anchorCy: 270, side: 'right' },
  { part: 'back', label: '背部', x: 20, y: 95, anchorCx: 58, anchorCy: 110, side: 'left' },
  { part: 'abs', label: '腹部', x: 180, y: 200, anchorCx: 125, anchorCy: 150, side: 'right' },
  { part: 'core', label: '核心', x: 20, y: 165, anchorCx: 72, anchorCy: 165, side: 'left' },
];

export default function HumanBodySelector({ selectedParts, onToggle }: Props) {
  const [showBack, setShowBack] = useState(false);

  const handleToggle = (part: BodyPart) => {
    if (part === 'back') {
      setShowBack(true);
    } else if (part === 'chest' || part === 'abs') {
      setShowBack(false);
    }
    onToggle(part);
  };

  return (
    <div className={styles.container}>
      <div className={styles.bodyStage}>
        <div className={`${styles.flipCard} ${showBack ? styles.flipped : ''}`}>
          <div className={styles.flipFront}>
            <FrontBodySvg selectedParts={selectedParts} onToggle={handleToggle} />
          </div>
          <div className={styles.flipBack}>
            <BackBodySvg selectedParts={selectedParts} onToggle={handleToggle} />
          </div>
        </div>

        {/* Connecting lines + buttons overlay */}
        <svg className={styles.linesOverlay} viewBox="0 0 200 400" width="100%" height="100%">
          {PART_POSITIONS.map(({ part, label, x, y, anchorCx, anchorCy, side }) => {
            const active = selectedParts.includes(part);
            const mx = side === 'right' ? x - 30 : x + 30;
            return (
              <g key={part}>
                {/* Leader line */}
                <line
                  x1={anchorCx} y1={anchorCy}
                  x2={mx} y2={y}
                  stroke={active ? 'var(--accent)' : 'var(--border)'}
                  strokeWidth={active ? 1 : 0.5}
                  strokeDasharray={active ? 'none' : '2 2'}
                  style={{ transition: 'all 0.3s ease' }}
                />
                <line
                  x1={mx} y1={y}
                  x2={x} y2={y}
                  stroke={active ? 'var(--accent)' : 'var(--border)'}
                  strokeWidth={active ? 1 : 0.5}
                  strokeDasharray={active ? 'none' : '2 2'}
                  style={{ transition: 'all 0.3s ease' }}
                />
                {/* Dot at anchor */}
                <circle
                  cx={anchorCx} cy={anchorCy} r={active ? 2.5 : 1.5}
                  fill={active ? 'var(--accent)' : 'var(--border)'}
                  style={{ transition: 'all 0.3s ease' }}
                />
                {/* Label background */}
                <rect
                  x={side === 'left' ? x - 35 : x - 5}
                  y={y - 9}
                  width={40}
                  height={18}
                  rx={2}
                  fill={active ? 'var(--accent)' : 'var(--surface-high)'}
                  stroke={active ? 'var(--accent)' : 'var(--border)'}
                  strokeWidth="0.5"
                  style={{ cursor: 'pointer', transition: 'all 0.2s ease' }}
                  onClick={() => handleToggle(part)}
                />
                {/* Label text */}
                <text
                  x={side === 'left' ? x - 15 : x + 15}
                  y={y + 4}
                  textAnchor="middle"
                  fill={active ? 'var(--text-inverse)' : 'var(--text-secondary)'}
                  fontSize="9"
                  fontWeight={active ? 'bold' : 'normal'}
                  style={{ cursor: 'pointer', pointerEvents: 'none', transition: 'all 0.2s ease' }}
                >
                  {label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}
