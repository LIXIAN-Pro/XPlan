import { useState, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import DrawerMenu from '../DrawerMenu/DrawerMenu';
import BottomBar from '../BottomBar/BottomBar';
import styles from './Layout.module.css';

interface LayoutProps {
  children: ReactNode;
  onBack?: () => void;
}

export default function Layout({ children, onBack }: LayoutProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  return (
    <div className={styles.page}>
      <DrawerMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />

      <div className={styles.pageHeader}>
        {onBack ? (
          <button className={styles.backBtn} onClick={onBack} aria-label="Back">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="19" y1="12" x2="5" y2="12" />
              <polyline points="12 19 5 12 12 5" />
            </svg>
          </button>
        ) : (
          <div className={styles.headerSpacer} />
        )}
        <h1 className={styles.pageTitle}>XPLAN</h1>
        <button className={styles.menuBtn} onClick={() => setMenuOpen(true)} aria-label="Menu">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="3" y1="6" x2="21" y2="6" />
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="18" x2="21" y2="18" />
          </svg>
        </button>
      </div>

      <div className={styles.pageContent} key={location.pathname}>{children}</div>

      <BottomBar />
    </div>
  );
}
