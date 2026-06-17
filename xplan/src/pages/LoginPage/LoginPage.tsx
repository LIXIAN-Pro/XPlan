import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAppData, saveAppData } from '../../utils/storage';
import styles from './LoginPage.module.css';

const BG_URL = 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80';

export default function LoginPage() {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const validatePassword = (pw: string): string | null => {
    if (pw.length < 6) return 'Password must be at least 6 characters';
    if (/[一-鿿]/.test(pw)) return 'Password cannot contain Chinese characters';
    return null;
  };

  const validatePhone = (ph: string): string | null => {
    if (!/^1[3-9]\d{9}$/.test(ph)) return 'Please enter a valid phone number';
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
        setError('An account already exists on this device');
        return;
      }
      data.user = { phone, password };
      saveAppData(data);
      navigate('/home');
    } else {
      if (!data.user) {
        setError('No account found, please register first');
        return;
      }
      if (data.user.phone !== phone || data.user.password !== password) {
        setError('Incorrect phone number or password');
        return;
      }
      navigate('/home');
    }
  };

  return (
    <div className={styles.container}>
      <img className={styles.bgImage} src={BG_URL} alt="" />
      <div className={styles.overlay} />
      <div className={styles.card}>
        <h1 className={styles.title}>XPLAN</h1>
        <p className={styles.subtitle}>TRAINING SYSTEM</p>

        <div className={styles.tabs}>
          <button
            className={`${styles.tab} ${mode === 'login' ? styles.tabActive : ''}`}
            onClick={() => { setMode('login'); setError(''); }}
          >
            LOGIN
          </button>
          <button
            className={`${styles.tab} ${mode === 'register' ? styles.tabActive : ''}`}
            onClick={() => { setMode('register'); setError(''); }}
          >
            REGISTER
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className={styles.inputGroup}>
            <label className={styles.inputLabel}>PHONE</label>
            <input
              className={styles.input}
              type="tel"
              maxLength={11}
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Enter phone number"
            />
          </div>
          <div className={styles.inputGroup}>
            <label className={styles.inputLabel}>PASSWORD</label>
            <input
              className={styles.input}
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Min 6 characters"
            />
          </div>
          {error && <p className={styles.error}>{error}</p>}
          <button className={styles.btn} type="submit">
            {mode === 'login' ? 'LOGIN' : 'REGISTER'}
          </button>
        </form>
      </div>
    </div>
  );
}
