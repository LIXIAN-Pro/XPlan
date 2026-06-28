import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../../context/useLanguage';
import { saveAppData } from '../../utils/storage';
import { login, register } from '../../services/auth';
import { pullData } from '../../services/sync';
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

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');

    const phoneErr = validatePhone(phone);
    if (phoneErr) { setError(phoneErr); return; }

    const pwErr = validatePassword(password);
    if (pwErr) { setError(pwErr); return; }

    setLoading(true);

    try {
      if (mode === 'register') {
        await register(phone, password);
        // Initialize empty local data for new user
        saveAppData({
          user: { phone, password },
          myExercises: { chest: [], back: [], shoulder: [], leg: [], arm: [], abs: [], core: [] },
          trainingRecords: {},
          personalRecords: { benchPress: [], squat: [], deadlift: [], pullUps: [], bodyWeight: '', customRecords: [] },
          themeColor: 'hermes',
        });
      } else {
        const authResult = await login(phone, password);
        // Pull latest data from backend
        try {
          const remote = await pullData();
          saveAppData({
            user: { phone: authResult.phone, password },
            myExercises: remote.myExercises,
            trainingRecords: remote.trainingRecords,
            personalRecords: remote.personalRecords,
            themeColor: remote.themeColor,
          });
          if (remote.language) {
            localStorage.setItem('xplan_language', remote.language);
          }
        } catch {
          // If pull fails, init with empty data
          saveAppData({
            user: { phone: authResult.phone, password },
            myExercises: { chest: [], back: [], shoulder: [], leg: [], arm: [], abs: [], core: [] },
            trainingRecords: {},
            personalRecords: { benchPress: [], squat: [], deadlift: [], pullUps: [], bodyWeight: '', customRecords: [] },
            themeColor: 'hermes',
          });
        }
      }
      navigate('/home');
    } catch (err: any) {
      setError(err.message || '服务器错误，请稍后重试');
    } finally {
      setLoading(false);
    }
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
