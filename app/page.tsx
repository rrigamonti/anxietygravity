import Link from 'next/link';
import styles from './page.module.css';
import { ArrowRight, BookOpen, PenTool, ClipboardList, Activity } from 'lucide-react';

export default function Home() {
  return (
    <div className={styles.container}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className="container">
          <h1 className={styles.heroTitle}>Find Your Calm.</h1>
          <p className={styles.heroSubtitle}>
            A safe space to understand anxiety, check your levels, and find tools to help you cope.
          </p>
          <div className={styles.heroActions}>
            <Link href="/assessments" className={styles.primaryButton}>
              Take Anxiety Test
            </Link>
            <Link href="/info" className={styles.secondaryButton}>
              Learn More
            </Link>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className={styles.features}>
        <div className="container">
          <div className={styles.grid}>

            <Link href="/info" className={styles.card}>
              <div className={styles.iconWrapper}><BookOpen size={32} /></div>
              <h3 className={styles.cardTitle}>Understanding Anxiety</h3>
              <p className={styles.cardText}> comprehensive guides on symptoms, disorders, and causes.</p>
              <span className={styles.cardLink}>Explore Topics <ArrowRight size={16} /></span>
            </Link>

            <Link href="/blog" className={styles.card}>
              <div className={styles.iconWrapper}><PenTool size={32} /></div>
              <h3 className={styles.cardTitle}>Latest Articles</h3>
              <p className={styles.cardText}>News, research, and personal stories to help you feel less alone.</p>
              <span className={styles.cardLink}>Read Blog <ArrowRight size={16} /></span>
            </Link>

            <Link href="/assessments" className={styles.card}>
              <div className={styles.iconWrapper}><ClipboardList size={32} /></div>
              <h3 className={styles.cardTitle}>Self-Assessments</h3>
              <p className={styles.cardText}>Scientifically-backed tests to gauge your anxiety levels.</p>
              <span className={styles.cardLink}>Start Test <ArrowRight size={16} /></span>
            </Link>

            <Link href="/tools" className={styles.card}>
              <div className={styles.iconWrapper}><Activity size={32} /></div>
              <h3 className={styles.cardTitle}>Coping Tools</h3>
              <p className={styles.cardText}>Interactive breathing exercises and grounding techniques.</p>
              <span className={styles.cardLink}>Try Tools <ArrowRight size={16} /></span>
            </Link>

          </div>
        </div>
      </section>
    </div>
  );
}
