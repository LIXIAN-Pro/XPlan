import { NavLink, useLocation } from 'react-router-dom';
import styles from './BottomBar.module.css';

const tabs = [
  { to: '/exercises', icon: 'dumbbell' },
  { to: '/today', icon: 'today' },
  { to: '/progress', icon: 'progress' },
  { to: '/diet', icon: 'diet' },
  { to: '/records', icon: 'records' },
];

function TabIcon({ type, active }: { type: string; active: boolean }) {
  const color = active ? 'var(--accent)' : 'var(--text-tertiary)';
  switch (type) {
    case 'dumbbell':
      return <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5"><path d="M3 10v4"/><path d="M6 8v8"/><path d="M18 8v8"/><path d="M21 10v4"/><path d="M6 12h12"/></svg>;
    case 'today':
      return <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5"><rect x="5" y="3" width="14" height="18"/><path d="M9 8h6"/><path d="M9 12h6"/><path d="M9 16h4"/></svg>;
    case 'diet':
      return <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5"><path d="M4 19h16"/><path d="M5 19C5 12 7 5 12 5s7 7 7 14"/><path d="M12 2v4"/><path d="M8 20v2a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1v-2"/></svg>;
    case 'progress':
      return <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5"><path d="M4 18h16"/><path d="M7 15v3"/><path d="M12 11v7"/><path d="M17 7v11"/><path d="M6 10l4-3 4 2 4-5"/></svg>;
    case 'records':
      return <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><path d="M12 12l5-5"/></svg>;
    default: return null;
  }
}

export default function BottomBar() {
  const location = useLocation();
  return (
    <nav className={styles.bar}>
      {tabs.map((tab) => (
        <NavLink key={tab.to} to={tab.to} className={({ isActive }) => {
          const highlight = isActive || (tab.to === '/today' && (location.pathname === '/plan' || location.pathname === '/cardio-timer'));
          return `${styles.tab} ${highlight ? styles.tabActive : ''}`;
        }}>
          {({ isActive }) => {
            const highlight = isActive || (tab.to === '/today' && (location.pathname === '/plan' || location.pathname === '/cardio-timer'));
            return <TabIcon type={tab.icon} active={highlight} />;
          }}
        </NavLink>
      ))}
    </nav>
  );
}
