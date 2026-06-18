import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { clearUser } from '../../utils/storage';
import styles from './DrawerMenu.module.css';

interface DrawerMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function DrawerMenu({ isOpen, onClose }: DrawerMenuProps) {
  const { t } = useLanguage();
  const navigate = useNavigate();

  const handleNav = (to: string) => {
    navigate(to);
    onClose();
  };

  const handleLogout = () => {
    clearUser();
    onClose();
    navigate('/login');
  };

  const menuItems = [
    { to: '/home', label: t('nav.home'), icon: 'home' },
    { to: '/exercises', label: t('nav.exercise'), icon: 'dumbbell' },
    { to: '/today', label: t('nav.today'), icon: 'today' },
    { to: '/diet', label: t('nav.diet'), icon: 'diet' },
    { to: '/progress', label: t('nav.progress'), icon: 'progress' },
    { to: '/records', label: t('nav.records'), icon: 'records' },
    { to: '/settings', label: t('nav.settings'), icon: 'settings' },
  ];

  const iconSVG = (type: string) => {
    const color = 'var(--text-secondary)';
    switch (type) {
      case 'home':
        return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>;
      case 'dumbbell':
        return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5"><rect x="2" y="5" width="6" height="5"/><rect x="16" y="5" width="6" height="5"/><line x1="8" y1="7.5" x2="16" y2="7.5" strokeWidth="2.5"/><rect x="2" y="13" width="6" height="5"/><rect x="16" y="13" width="6" height="5"/><line x1="8" y1="15.5" x2="16" y2="15.5" strokeWidth="2.5"/></svg>;
      case 'today':
        return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5"><rect x="3" y="4" width="18" height="18"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>;
      case 'diet':
        return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round"><path d="M2 17h20"/><path d="M4 17c0-6 3-12 8-12s8 6 8 12"/><path d="M12 5v-3"/><line x1="9" y1="1.5" x2="15" y2="1.5"/><path d="M8 17v3a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1v-3"/></svg>;
      case 'progress':
        return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5"><rect x="3" y="3" width="18" height="18" rx="0"/><polyline points="7 15 10 10 13 13 17 7"/><circle cx="17" cy="7" r="1.5" fill={color}/></svg>;
      case 'records':
        return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>;
      case 'settings':
        return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5"><circle cx="12" cy="12" r="3"/><path d="M12 1v3m0 16v3M4.22 4.22l2.12 2.12m11.32 11.32l2.12 2.12M1 12h3m16 0h3M4.22 19.78l2.12-2.12m11.32-11.32l2.12-2.12"/></svg>;
      default: return null;
    }
  };

  return (
    <>
      {isOpen && <div className={styles.backdrop} onClick={onClose} />}
      <div className={`${styles.drawer} ${isOpen ? styles.drawerOpen : ''}`}>
        <div className={styles.drawerHeader}>
          <span className={styles.drawerTitle}>XPLAN</span>
          <button className={styles.closeBtn} onClick={onClose}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>
        <div className={styles.menuList}>
          {menuItems.map((item) => (
            <button key={item.to} className={styles.menuItem} onClick={() => handleNav(item.to)}>
              <span className={styles.menuIcon}>{iconSVG(item.icon)}</span>
              <span className={styles.menuLabel}>{item.label}</span>
            </button>
          ))}
        </div>
        <div className={styles.drawerFooter}>
          <button className={styles.logoutBtn} onClick={handleLogout}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>
            </svg>
            <span>{t('me.logout')}</span>
          </button>
        </div>
      </div>
    </>
  );
}
