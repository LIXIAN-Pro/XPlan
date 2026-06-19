import { useState } from 'react';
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

  const [confirmLogout, setConfirmLogout] = useState(false);

  const handleLogout = () => {
    if (!confirmLogout) {
      setConfirmLogout(true);
      return;
    }
    clearUser();
    onClose();
    navigate('/login');
  };

  const menuItems = [
    { to: '/home', label: t('nav.home'), icon: 'home' },
    { to: '/exercises', label: t('nav.exercise'), icon: 'dumbbell' },
    { to: '/today', label: t('nav.today'), icon: 'today' },
    { to: '/progress', label: t('nav.progress'), icon: 'progress' },
    { to: '/diet', label: t('nav.diet'), icon: 'diet' },
    { to: '/records', label: t('nav.records'), icon: 'records' },
    { to: '/settings', label: t('nav.settings'), icon: 'settings' },
  ];

  const iconSVG = (type: string) => {
    const color = 'var(--text-secondary)';
    switch (type) {
      case 'home':
        return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>;
      case 'dumbbell':
        return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8"><path d="M3 10v4"/><path d="M6 8v8"/><path d="M18 8v8"/><path d="M21 10v4"/><path d="M6 12h12"/></svg>;
      case 'today':
        return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8"><rect x="5" y="3" width="14" height="18"/><path d="M9 8h6"/><path d="M9 12h6"/><path d="M9 16h4"/></svg>;
      case 'diet':
        return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8"><path d="M4 19h16"/><path d="M5 19C5 12 7 5 12 5s7 7 7 14"/><path d="M12 2v4"/><path d="M8 20v2a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1v-2"/></svg>;
      case 'progress':
        return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8"><path d="M4 18h16"/><path d="M7 15v3"/><path d="M12 11v7"/><path d="M17 7v11"/><path d="M6 10l4-3 4 2 4-5"/></svg>;
      case 'records':
        return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><path d="M12 12l5-5"/></svg>;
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
          {confirmLogout ? (
            <div className={styles.logoutConfirm}>
              <span className={styles.logoutConfirmText}>确认退出？</span>
              <button className={styles.logoutYes} onClick={handleLogout}>退出</button>
              <button className={styles.logoutNo} onClick={() => setConfirmLogout(false)}>取消</button>
            </div>
          ) : (
            <button className={styles.logoutBtn} onClick={handleLogout}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>
              </svg>
              <span>{t('me.logout')}</span>
            </button>
          )}
        </div>
      </div>
    </>
  );
}
