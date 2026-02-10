import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import Link from 'next/link';
import '@/styles/globals.css';
import styles from './layout.module.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Calm & Coping | Anxiety Support',
  description: 'Your comprehensive resource for understanding, managing, and overcoming anxiety.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <header className={styles.header}>
          <div className={`container ${styles.navContainer}`}>
            <Link href="/" className={styles.logo}>
              Calm & Coping
            </Link>
            <nav className={styles.nav}>
              <Link href="/info" className={styles.navLink}>Info</Link>
              <Link href="/blog" className={styles.navLink}>Blog</Link>
              <Link href="/assessments" className={styles.navLink}>Tests</Link>
              <Link href="/tools" className={styles.navLink}>Tools</Link>
            </nav>
          </div>
        </header>
        <main className={styles.main}>
          {children}
        </main>
        <footer className={styles.footer}>
          <div className="container">
            <p>&copy; {new Date().getFullYear()} Calm & Coping. All rights reserved.</p>
            <p className={styles.disclaimer}>Disclaimer: This site is for informational purposes only and does not constitute medical advice.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
