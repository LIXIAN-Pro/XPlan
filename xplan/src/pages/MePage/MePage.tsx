import { useNavigate } from 'react-router-dom';
import Layout from '../../components/Layout/Layout';
import { useTheme } from '../../context/ThemeContext';
import { clearUser } from '../../utils/storage';
import type { ThemeColor } from '../../types';
import styles from './MePage.module.css';

const THEMES: { key: ThemeColor; label: string; color: string }[] = [
  { key: 'green', label: 'GREEN', color: '#00FF66' },
  { key: 'orange', label: 'ORANGE', color: '#FF6B00' },
  { key: 'pink', label: 'PINK', color: '#FF4088' },
];

export default function MePage() {
  const navigate = useNavigate();
  const { theme, setTheme } = useTheme();

  const handleLogout = () => {
    clearUser();
    navigate('/login');
  };

  return (
    <Layout title="ME">
      <div className={styles.menuList}>
        <button className={styles.menuItem} onClick={() => navigate('/records')}>
          PERSONAL RECORDS
          <span className={styles.menuArrow}>&gt;</span>
        </button>
        <button className={styles.menuItem} onClick={() => navigate('/progress')}>
          PROGRESS TRACKING
          <span className={styles.menuArrow}>&gt;</span>
        </button>
      </div>

      <div className={styles.sectionTitle}>THEME COLOR</div>
      <div className={styles.themeRow}>
        {THEMES.map((t) => (
          <button
            key={t.key}
            className={`${styles.themeBtn} ${theme === t.key ? styles.themeBtnActive : ''}`}
            onClick={() => setTheme(t.key)}
          >
            <span
              className={styles.themeSwatch}
              style={{ background: t.color }}
            />
            {t.label}
          </button>
        ))}
      </div>

      <button className={styles.logoutBtn} onClick={handleLogout}>
        LOGOUT
      </button>
    </Layout>
  );
}
