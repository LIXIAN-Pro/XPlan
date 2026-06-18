import { NavLink } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import styles from './BottomNav.module.css';

function NavIcon({ type, active }: { type: string; active: boolean }) {
  const color = active ? 'var(--accent)' : 'var(--text-secondary)';
  switch (type) {
    case 'home':
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2">
          <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
          <polyline points="9 22 9 12 15 12 15 22" />
        </svg>
      );
    case 'dumbbell':
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2">
          <path d="M6.5 6.5h11v11H6.5z" />
          <rect x="2" y="6" width="4.5" height="12" rx="0" />
          <rect x="17.5" y="6" width="4.5" height="12" rx="0" />
          <line x1="6.5" y1="12" x2="2" y2="12" stroke={color} strokeWidth="2" />
          <line x1="17.5" y1="12" x2="22" y2="12" stroke={color} strokeWidth="2" />
        </svg>
      );
    case 'today':
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2">
          <rect x="3" y="4" width="18" height="18" rx="0" />
          <line x1="16" y1="2" x2="16" y2="6" />
          <line x1="8" y1="2" x2="8" y2="6" />
          <line x1="3" y1="10" x2="21" y2="10" />
          <rect x="7" y="14" width="3" height="3" />
          <rect x="14" y="14" width="3" height="3" />
        </svg>
      );
    case 'food':
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2">
          <path d="M18 8h1a4 4 0 0 1 0 8h-1" />
          <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z" />
          <line x1="6" y1="1" x2="6" y2="4" />
          <line x1="10" y1="1" x2="10" y2="4" />
          <line x1="14" y1="1" x2="14" y2="4" />
        </svg>
      );
    case 'user':
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2">
          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
          <circle cx="12" cy="7" r="4" />
        </svg>
      );
    default:
      return null;
  }
}

export default function BottomNav() {
  const { t } = useLanguage();

  const tabs = [
    { to: '/home', label: t('nav.home'), icon: 'home' },
    { to: '/exercises', label: t('nav.exercise'), icon: 'dumbbell' },
    { to: '/today', label: t('nav.today'), icon: 'today' },
    { to: '/diet', label: t('nav.diet'), icon: 'food' },
    { to: '/me', label: t('nav.me'), icon: 'user' },
  ];

  return (
    <nav className={styles.nav}>
      {tabs.map((tab) => (
        <NavLink
          key={tab.to}
          to={tab.to}
          className={({ isActive }) =>
            `${styles.tab} ${isActive ? styles.tabActive : ''}`
          }
        >
          {({ isActive }) => (
            <>
              <NavIcon type={tab.icon} active={isActive} />
              <span className={styles.label}>{tab.label}</span>
            </>
          )}
        </NavLink>
      ))}
    </nav>
  );
}
