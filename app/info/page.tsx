import Link from 'next/link';
import { articles, clusters } from '@/utils/content-data';
import styles from './page.module.css';

export default function InfoPage() {
    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <h1 className={styles.title}>Anxiety Information Center</h1>
                <p className={styles.subtitle}>
                    Expert-backed articles to help you understand every aspect of anxiety.
                </p>
            </header>

            {clusters.map((cluster) => (
                <section key={cluster} className={styles.section}>
                    <h2 className={styles.clusterTitle}>{cluster}</h2>
                    <div className={styles.grid}>
                        {articles.filter(a => a.cluster === cluster).map((article) => (
                            <Link href={`/info/${article.slug}`} key={article.slug} className={styles.card}>
                                <span className={styles.tag}>{article.emotionalTheme}</span>
                                <h3 className={styles.cardTitle}>{article.page}</h3>
                                <p className={styles.cardText}>{article.title}</p>
                                <div className={styles.meta}>
                                    <span className={styles.readMore}>Read Article &rarr;</span>
                                </div>
                            </Link>
                        ))}
                    </div>
                </section>
            ))}
        </div>
    );
}
