import Link from 'next/link';
import { Wind, Anchor } from 'lucide-react'; // Simulating icons
import styles from './page.module.css';

export default function ToolsPage() {
    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <h1 className={styles.title}>Coping Tools</h1>
                <p className={styles.subtitle}>
                    Interactive exercises to help you manage anxiety in the moment.
                </p>
            </header>

            <div className={styles.grid}>

                <Link href="/tools/breathing" className={styles.card}>
                    <div className={`${styles.iconWrapper} ${styles.blue}`}>
                        <Wind size={40} />
                    </div>
                    <h2 className={styles.cardTitle}>4-7-8 Breathing</h2>
                    <p className={styles.cardText}>
                        A rhythmic breathing pattern to reduce stress and help you sleep.
                    </p>
                    <span className={styles.action}>Start Exercise &rarr;</span>
                </Link>

                <Link href="/tools/grounding" className={styles.card}>
                    <div className={`${styles.iconWrapper} ${styles.sand}`}>
                        <Anchor size={40} />
                    </div>
                    <h2 className={styles.cardTitle}>5-4-3-2-1 Grounding</h2>
                    <p className={styles.cardText}>
                        Connect with your senses to stop spinning thoughts and return to the present.
                    </p>
                    <span className={styles.action}>Start Exercise &rarr;</span>
                </Link>

            </div>
        </div>
    );
}
