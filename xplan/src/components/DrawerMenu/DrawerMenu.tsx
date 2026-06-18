import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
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

  const menuItems = [
    { to: '/home', label: t('nav.home'), icon: 'home' },
    { to: '/exercises', label: t('nav.exercise'), icon: 'dumbbell' },
    { to: '/today', label: t('nav.today'), icon: 'today' },
    { to: '/diet', label: t('nav.diet'), icon: 'food' },
    { to: '/me', label: t('nav.me'), icon: 'user' },
  ];

  const iconSVG = (type: string) => {
    const color = 'var(--text)';
    switch (type) {
      case 'home': return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>;
      case 'dumbbell': return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5"><path d="M6.5 6.5h11v11H6.5z"/><rect x="2" y="6" width="4.5" height="12"/><rect x="17.5" y="6" width="4.5" height="12"/></svg>;
      case 'today': return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5"><rect x="3" y="4" width="18" height="18"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>;
      case 'food': return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5"><path d="M18 8h1a4 4 0 0 1 0 8h-1"/><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"/></svg>;
      case 'user': return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>;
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
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>
        <div className={styles.menuList}>
          {menuItems.map((item) => (
            <button key={item.to} className={styles.menuItem} onClick={() => handleNav(item.to)}>
              <span className={styles.menuIcon}>{iconSVG(item.icon)}</span>
              <span className={styles.menuLabel}>{item.label}</span>
              <span className={styles.menuArrow}>&gt;</span>
            </button>
          ))}
        </div>
      </div>
    </>
  );
}
