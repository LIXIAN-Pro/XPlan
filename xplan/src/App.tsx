import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { isLoggedIn } from './utils/storage';
import LoginPage from './pages/LoginPage/LoginPage';
import HomePage from './pages/HomePage/HomePage';
import ExercisesPage from './pages/ExercisesPage/ExercisesPage';
import TodayPage from './pages/TodayPage/TodayPage';
import PlanPage from './pages/PlanPage/PlanPage';
import DietPage from './pages/DietPage/DietPage';
import MePage from './pages/MePage/MePage';
import ProgressPage from './pages/ProgressPage/ProgressPage';
import RecordsPage from './pages/RecordsPage/RecordsPage';
import SettingsPage from './pages/SettingsPage/SettingsPage';
import CardioTimerPage from './pages/CardioTimerPage/CardioTimerPage';
import styles from './App.module.css';

function AuthGuard({ children }: { children: React.ReactNode }) {
  if (!isLoggedIn()) {
    return <Navigate to="/login" replace />;
  }
  return <>{children}</>;
}

export default function App() {
  return (
    <ThemeProvider>
      <div className={styles.app}>
        <HashRouter>
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/home" element={<AuthGuard><HomePage /></AuthGuard>} />
            <Route path="/exercises" element={<AuthGuard><ExercisesPage /></AuthGuard>} />
            <Route path="/today" element={<AuthGuard><TodayPage /></AuthGuard>} />
            <Route path="/plan" element={<AuthGuard><PlanPage /></AuthGuard>} />
            <Route path="/diet" element={<AuthGuard><DietPage /></AuthGuard>} />
            <Route path="/me" element={<AuthGuard><MePage /></AuthGuard>} />
            <Route path="/progress" element={<AuthGuard><ProgressPage /></AuthGuard>} />
            <Route path="/records" element={<AuthGuard><RecordsPage /></AuthGuard>} />
            <Route path="/settings" element={<AuthGuard><SettingsPage /></AuthGuard>} />
            <Route path="/cardio-timer" element={<AuthGuard><CardioTimerPage /></AuthGuard>} />
            <Route path="*" element={<Navigate to={isLoggedIn() ? '/home' : '/login'} replace />} />
          </Routes>
        </HashRouter>
      </div>
    </ThemeProvider>
  );
}
