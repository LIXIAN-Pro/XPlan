import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { getAppData, saveAppData } from '../../utils/storage';
import styles from './LoginPage.module.css';

const BG_URL = './XPLAN.png';

export default function LoginPage() {
  const { t } = useLanguage();
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const validatePassword = (pw: string): string | null => {
    if (pw.length < 6) return t('login.errPasswordLength');
    if (/[一-鿿]/.test(pw)) return t('login.errPasswordChinese');
    return null;
  };

  const validatePhone = (ph: string): string | null => {
    if (!/^1[3-9]\d{9}$/.test(ph)) return t('login.errPhone');
    return null;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError('');

    const phoneErr = validatePhone(phone);
    if (phoneErr) { setError(phoneErr); return; }

    const pwErr = validatePassword(password);
    if (pwErr) { setError(pwErr); return; }

    const data = getAppData();

    if (mode === 'register') {
      if (data.user) {
        setError(t('login.errAccountExists'));
        return;
      }
      data.user = { phone, password };
      saveAppData(data);
    } else {
      if (!data.user) {
        setError(t('login.errNoAccount'));
        return;
      }
      if (data.user.phone !== phone || data.user.password !== password) {
        setError(t('login.errCredentials'));
        return;
      }
    }
    setLoading(true);
    setTimeout(() => navigate('/home'), 800);
  };

  return (
    <div className={styles.container}>
      <img className={styles.bgImage} src={BG_URL} alt="" />
      <div className={styles.overlay} />
      <div className={styles.card}>
        <div className={styles.brand}>
          <span className={styles.brandX}>X</span>
          <span className={styles.brandPlan}>Plan</span>
        </div>

        <div className={styles.tabs}>
          <button
            className={`${styles.tab} ${mode === 'login' ? styles.tabActive : ''}`}
            onClick={() => { setMode('login'); setError(''); }}
          >
            {t('login.login')}
          </button>
          <button
            className={`${styles.tab} ${mode === 'register' ? styles.tabActive : ''}`}
            onClick={() => { setMode('register'); setError(''); }}
          >
            {t('login.register')}
          </button>
        </div>

        <form key={mode} onSubmit={handleSubmit}>
          <div className={styles.inputGroup}>
            <label className={styles.inputLabel}>{t('login.phone')}</label>
            <input
              className={styles.input}
              type="tel"
              maxLength={11}
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </div>
          <div className={styles.inputGroup}>
            <label className={styles.inputLabel}>{t('login.password')}</label>
            <input
              className={styles.input}
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          {error && <p className={styles.error}>{error}</p>}
          <button className={`${styles.btn} ${loading ? styles.btnLoading : ''}`} type="submit" disabled={loading}>
            {loading ? (
              <span className={styles.spinner} />
            ) : (
              mode === 'login' ? t('login.btnLogin') : t('login.btnRegister')
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
