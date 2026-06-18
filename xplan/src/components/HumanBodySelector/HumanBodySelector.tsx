import { useState } from 'react';
import FrontBodySvg from './FrontBodySvg';
import BackBodySvg from './BackBodySvg';
import type { BodyPart } from './types';
import styles from './HumanBodySelector.module.css';

interface Props {
  selectedParts: BodyPart[];
  onToggle: (part: BodyPart) => void;
}

const PART_BUTTONS: { part: BodyPart; label: string }[] = [
  { part: 'chest', label: '胸部' },
  { part: 'shoulder', label: '肩部' },
  { part: 'arm', label: '手臂' },
  { part: 'abs', label: '腹部' },
  { part: 'leg', label: '腿部' },
  { part: 'back', label: '背部' },
  { part: 'core', label: '核心' },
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
      {/* Body SVG with flip */}
      <div className={styles.bodyStage}>
        <div className={`${styles.flipCard} ${showBack ? styles.flipped : ''}`}>
          <div className={styles.flipFront}>
            <FrontBodySvg selectedParts={selectedParts} onToggle={handleToggle} />
          </div>
          <div className={styles.flipBack}>
            <BackBodySvg selectedParts={selectedParts} onToggle={handleToggle} />
          </div>
        </div>
      </div>

      {/* Selection buttons */}
      <div className={styles.btnGrid}>
        {PART_BUTTONS.map(({ part, label }) => {
          const active = selectedParts.includes(part);
          return (
            <button
              key={part}
              className={`${styles.partBtn} ${active ? styles.partBtnActive : ''}`}
              onClick={() => handleToggle(part)}
            >
              {label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
