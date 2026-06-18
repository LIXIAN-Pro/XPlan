import type { ReactNode } from 'react';
import BottomNav from '../BottomNav/BottomNav';
import styles from './Layout.module.css';

interface LayoutProps {
  title?: string;
  children: ReactNode;
  onBack?: () => void;
}

export default function Layout({ title, children, onBack }: LayoutProps) {
  return (
    <div className={styles.page}>
      {title && (
        <div className={styles.pageHeader}>
          {onBack && (
            <button className={styles.backBtn} onClick={onBack} aria-label="Back">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>
          )}
          <h1 className={styles.pageTitle}>{title}</h1>
        </div>
      )}
      <div className={styles.pageContent}>{children}</div>
      <BottomNav />
    </div>
  );
}
