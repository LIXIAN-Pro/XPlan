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
      return <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5"><rect x="2" y="5" width="6" height="5"/><rect x="16" y="5" width="6" height="5"/><line x1="8" y1="7.5" x2="16" y2="7.5" strokeWidth="2.5"/><rect x="2" y="13" width="6" height="5"/><rect x="16" y="13" width="6" height="5"/><line x1="8" y1="15.5" x2="16" y2="15.5" strokeWidth="2.5"/></svg>;
    case 'today':
      return <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5"><rect x="3" y="4" width="18" height="18"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>;
    case 'diet':
      return <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round"><path d="M2 17h20"/><path d="M4 17c0-6 3-12 8-12s8 6 8 12"/><path d="M12 5v-3"/><line x1="9" y1="1.5" x2="15" y2="1.5"/><path d="M8 17v3a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1v-3"/></svg>;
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
