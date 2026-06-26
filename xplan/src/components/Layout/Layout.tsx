import { type ReactNode } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import BottomBar from '../BottomBar/BottomBar';
import styles from './Layout.module.css';

interface LayoutProps {
  children: ReactNode;
  onBack?: () => void;
}

export default function Layout({ children, onBack }: LayoutProps) {
  const location = useLocation();
  const navigate = useNavigate();

  const isHome = location.pathname === '/home';
  const isSettings = location.pathname === '/settings';

  return (
    <div className={styles.page}>

      <div className={styles.pageHeader}>
        {onBack ? (
          <button className={styles.backBtn} onClick={onBack} aria-label="Back">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="19" y1="12" x2="5" y2="12" />
              <polyline points="12 19 5 12 12 5" />
            </svg>
          </button>
        ) : (
          <button className={`${styles.homeBtn} ${isHome ? styles.homeBtnActive : ''}`} onClick={() => navigate('/home')} aria-label="Home">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
              <polyline points="9 22 9 12 15 12 15 22" />
            </svg>
          </button>
        )}
        <h1 className={styles.pageTitle}>XPLAN</h1>
        <button className={`${styles.settingsBtn} ${isSettings ? styles.settingsBtnActive : ''}`} onClick={() => navigate('/settings')} aria-label="Settings">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="3" />
            <path d="M12 1v3m0 16v3M4.22 4.22l2.12 2.12m11.32 11.32l2.12 2.12M1 12h3m16 0h3M4.22 19.78l2.12-2.12m11.32-11.32l2.12-2.12" />
          </svg>
        </button>
      </div>

      <div className={styles.pageContent} key={location.pathname}>{children}</div>

      <BottomBar />
    </div>
  );
}
