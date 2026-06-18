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
      return <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5"><circle cx="12" cy="4" r="2"/><path d="M12 6v6"/><line x1="8" y1="12" x2="16" y2="12" strokeWidth="2.5"/><path d="M8 12a3 3 0 0 0-3 3v.5c0 .28.22.5.5.5h13c.28 0 .5-.22.5-.5V15a3 3 0 0 0-3-3"/><line x1="5" y1="12" x2="5" y2="20" strokeWidth="2"/><line x1="19" y1="12" x2="19" y2="20" strokeWidth="2"/><rect x="3" y="20" width="4" height="1.5"/><rect x="17" y="20" width="4" height="1.5"/></svg>;
    case 'today':
      return <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5"><rect x="3" y="4" width="18" height="18"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>;
    case 'diet':
      return <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5"><path d="M18 4c-2 2-3 5-3 8 0 3 .5 7 3 9"/><path d="M6 4c2 2 3 5 3 8 0 3-.5 7-3 9"/><path d="M7 6c2 1 3 3 3 6"/><path d="M17 6c-2 1-3 3-3 6"/><path d="M10 8c1 .5 2 2 2 4h0c0 2-1 3.5-2 4"/><path d="M14 8c-1 .5-2 2-2 4h0c0 2 1 3.5 2 4"/><line x1="12" y1="8" x2="12" y2="2"/></svg>;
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
