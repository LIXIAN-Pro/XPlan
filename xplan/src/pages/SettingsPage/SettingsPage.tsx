import { useNavigate } from 'react-router-dom';
import Layout from '../../components/Layout/Layout';
import { useTheme } from '../../context/ThemeContext';
import { useLanguage, type Language } from '../../context/LanguageContext';
import type { ThemeColor } from '../../types';
import styles from './SettingsPage.module.css';

const THEMES: { key: ThemeColor; label: string; color: string }[] = [
  { key: 'hermes', label: 'HERMES', color: '#F37021' },
  { key: 'charcoal', label: 'CHARCOAL', color: '#505050' },
  { key: 'bottega', label: 'BOTTEGA', color: '#1B9E3F' },
  { key: 'cartier', label: 'CARTIER', color: '#C62828' },
  { key: 'tiffany', label: 'TIFFANY', color: '#0ABAB5' },
  { key: 'lv', label: 'LV', color: '#795548' },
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
    </Layout>
  );
}
