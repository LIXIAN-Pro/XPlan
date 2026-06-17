import type { ReactNode } from 'react';
import BottomNav from '../BottomNav/BottomNav';
import styles from './Layout.module.css';

interface LayoutProps {
  title?: string;
  children: ReactNode;
}

export default function Layout({ title, children }: LayoutProps) {
  return (
    <div className={styles.page}>
      {title && (
        <div className={styles.pageHeader}>
          <h1 className={styles.pageTitle}>{title}</h1>
        </div>
      )}
      <div className={styles.pageContent}>
        {children}
      </div>
      <BottomNav />
    </div>
  );
}
