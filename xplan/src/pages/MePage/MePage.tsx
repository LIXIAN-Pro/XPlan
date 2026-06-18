import { useNavigate } from 'react-router-dom';
import { useLanguage, type Language } from '../../context/LanguageContext';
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

const LANGUAGES: { key: Language; label: string }[] = [
  { key: 'zh', label: '中文' },
  { key: 'en', label: 'EN' },
  { key: 'ja', label: '日本語' },
  { key: 'ko', label: '한국어' },
];

export default function MePage() {
  const navigate = useNavigate();
  const { t, language, setLanguage } = useLanguage();
  const { theme, setTheme } = useTheme();

  const handleLogout = () => {
    clearUser();
    navigate('/login');
  };

  return (
    <Layout title={t('me.title')}>
      <div className={styles.menuList}>
        <button className={styles.menuItem} onClick={() => navigate('/records')}>
          {t('me.records')}
          <span className={styles.menuArrow}>&gt;</span>
        </button>
        <button className={styles.menuItem} onClick={() => navigate('/progress')}>
          {t('me.progress')}
          <span className={styles.menuArrow}>&gt;</span>
        </button>
      </div>

      <div className={styles.sectionTitle}>{t('me.language')}</div>
      <div className={styles.themeRow}>
        {LANGUAGES.map((l) => (
          <button
            key={l.key}
            className={`${styles.themeBtn} ${language === l.key ? styles.themeBtnActive : ''}`}
            onClick={() => setLanguage(l.key)}
          >
            {l.label}
          </button>
        ))}
      </div>

      <div className={styles.sectionTitle}>{t('me.theme')}</div>
      <div className={styles.themeRow}>
        {THEMES.map((tItem) => (
          <button
            key={tItem.key}
            className={`${styles.themeBtn} ${theme === tItem.key ? styles.themeBtnActive : ''}`}
            onClick={() => setTheme(tItem.key)}
          >
            <span
              className={styles.themeSwatch}
              style={{ background: tItem.color }}
            />
            {t(`theme.${tItem.key}`)}
          </button>
        ))}
      </div>

      <button className={styles.logoutBtn} onClick={handleLogout}>
        {t('me.logout')}
      </button>
    </Layout>
  );
}
