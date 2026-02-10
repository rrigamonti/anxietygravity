import styles from './page.module.css';

export default function BlogPage() {
    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <h1 className={styles.title}>The Anxiety Blog</h1>
                <p className={styles.subtitle}>Latest news, research updates, and personal stories.</p>
            </header>

            <div className={styles.grid}>
                {[1, 2, 3].map((i) => (
                    <article key={i} className={styles.card}>
                        <div className={styles.imagePlaceholder} />
                        <div className={styles.content}>
                            <span className={styles.date}>October 24, 2025</span>
                            <h2 className={styles.cardTitle}>New Research on Anxiety & Sleep</h2>
                            <p className={styles.excerpt}>A simplified look at how sleep cycles affect cortisol levels and anxiety.</p>
                            <span className={styles.readMore}>Read More &rarr;</span>
                        </div>
                    </article>
                ))}
            </div>
        </div>
    );
}
