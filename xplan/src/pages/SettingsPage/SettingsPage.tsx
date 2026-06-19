import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../../components/Layout/Layout';
import { useTheme } from '../../context/ThemeContext';
import { useLanguage, type Language } from '../../context/LanguageContext';
import { clearUser } from '../../utils/storage';
import type { ThemeColor } from '../../types';
import styles from './SettingsPage.module.css';

const THEMES: { key: ThemeColor; label: string; color: string }[] = [
  { key: 'hermes', label: 'HERMES', color: '#FF6B1A' },
  { key: 'charcoal', label: 'CHARCOAL', color: '#6B6B6B' },
  { key: 'bottega', label: 'BOTTEGA', color: '#22C24F' },
  { key: 'cartier', label: 'CARTIER', color: '#E83030' },
  { key: 'tiffany', label: 'TIFFANY', color: '#00D4CE' },
  { key: 'lv', label: 'LV', color: '#8D6248' },
];

const LANGUAGES: { key: Language; label: string }[] = [
  { key: 'zh', label: '中文' },
  { key: 'en', label: 'ENGLISH' },
  { key: 'ja', label: '日本語' },
  { key: 'ko', label: '한국어' },
];

export default function SettingsPage() {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const { theme, setTheme } = useTheme();
  const { language, setLanguage } = useLanguage();
  const [showLogout, setShowLogout] = useState(false);

  const handleLogout = () => {
    clearUser();
    navigate('/login');
  };

  return (
    <Layout onBack={() => navigate(-1)}>
      <div className={styles.section}>
        <h2 className={styles.sectionTitle}>{t('me.theme')}</h2>
        <div className={styles.optionRow}>
          {THEMES.map((th) => (
            <button
              key={th.key}
              className={`${styles.optionBtn} ${theme === th.key ? styles.optionBtnActive : ''}`}
              onClick={() => setTheme(th.key)}
            >
              <span className={styles.swatch} style={{ background: th.color }} />
              {th.label}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.section}>
        <h2 className={styles.sectionTitle}>{t('me.language')}</h2>
        <div className={styles.optionRow}>
          {LANGUAGES.map((l) => (
            <button
              key={l.key}
              className={`${styles.optionBtn} ${language === l.key ? styles.optionBtnActive : ''}`}
              onClick={() => setLanguage(l.key)}
            >
              {l.label}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.section}>
        <button className={styles.logoutBtn} onClick={() => setShowLogout(true)}>
          退出登录
        </button>
      </div>

      {showLogout && (
        <div className={styles.modalOverlay} onClick={() => setShowLogout(false)}>
          <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
            <h3 className={styles.modalTitle}>确认退出</h3>
            <p className={styles.modalText}>退出后需要重新登录，确定要退出吗？</p>
            <div className={styles.modalBtns}>
              <button className={styles.modalCancel} onClick={() => setShowLogout(false)}>取消</button>
              <button className={styles.modalConfirm} onClick={handleLogout}>退出</button>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
}
