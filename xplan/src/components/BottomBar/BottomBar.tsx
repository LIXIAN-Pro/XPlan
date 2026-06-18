import { NavLink } from 'react-router-dom';
import styles from './BottomBar.module.css';

const tabs = [
  { to: '/exercises', icon: 'dumbbell' },
  { to: '/today', icon: 'today' },
  { to: '/diet', icon: 'diet' },
  { to: '/progress', icon: 'progress' },
  { to: '/records', icon: 'records' },
];

function TabIcon({ type, active }: { type: string; active: boolean }) {
  const color = active ? 'var(--accent)' : 'var(--text-tertiary)';
  switch (type) {
    case 'dumbbell':
      return <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5"><path d="M6.5 6.5h11v11H6.5z"/><rect x="2" y="6" width="4.5" height="12"/><rect x="17.5" y="6" width="4.5" height="12"/><line x1="2" y1="12" x2="6.5" y2="12"/><line x1="17.5" y1="12" x2="22" y2="12"/></svg>;
    case 'today':
      return <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5"><rect x="3" y="4" width="18" height="18"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>;
    case 'diet':
      return <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5"><circle cx="12" cy="12" r="9"/><path d="M12 3v18"/><path d="M3 12h18"/><path d="M8 8c1-2 3-3 4-3s3 1 4 3"/></svg>;
    case 'progress':
      return <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5"><rect x="3" y="3" width="18" height="18" rx="0"/><polyline points="7 15 10 10 13 13 17 7"/><circle cx="17" cy="7" r="1.5" fill={color}/></svg>;
    case 'records':
      return <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>;
    default: return null;
  }
}

export default function BottomBar() {
  return (
    <nav className={styles.bar}>
      {tabs.map((tab) => (
        <NavLink key={tab.to} to={tab.to} className={({ isActive }) => `${styles.tab} ${isActive ? styles.tabActive : ''}`}>
          {({ isActive }) => <TabIcon type={tab.icon} active={isActive} />}
        </NavLink>
      ))}
    </nav>
  );
}
