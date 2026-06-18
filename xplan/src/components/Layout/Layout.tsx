import { useState, type ReactNode } from 'react';
import DrawerMenu from '../DrawerMenu/DrawerMenu';
import BottomBar from '../BottomBar/BottomBar';
import styles from './Layout.module.css';

interface LayoutProps {
  title?: string;
  children: ReactNode;
  onBack?: () => void;
}

export default function Layout({ title, children, onBack }: LayoutProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className={styles.page}>
      <DrawerMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />

      <div className={styles.pageHeader}>
        {onBack ? (
          <button className={styles.backBtn} onClick={onBack} aria-label="Back">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>
        ) : (
          <div className={styles.headerSpacer} />
        )}
        {title && <h1 className={styles.pageTitle}>{title}</h1>}
        <button className={styles.menuBtn} onClick={() => setMenuOpen(true)} aria-label="Menu">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="3" y1="6" x2="21" y2="6" />
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="18" x2="21" y2="18" />
          </svg>
        </button>
      </div>

      <div className={styles.pageContent}>{children}</div>

      <BottomBar />
    </div>
  );
}
