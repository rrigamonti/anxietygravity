import { notFound } from 'next/navigation';
import { articles } from '@/utils/content-data';
import styles from './page.module.css';

export function generateStaticParams() {
    return articles.map((article) => ({
        slug: article.slug,
    }));
}

export default function ArticlePage({ params }: { params: { slug: string } }) {
    const article = articles.find((a) => a.slug === params.slug);

    if (!article) {
        notFound();
    }

    return (
        <article className={styles.container}>
            <header className={styles.header}>
                <div className={styles.meta}>
                    <span className={styles.cluster}>{article.cluster}</span>
                    <span className={styles.theme}>{article.emotionalTheme}</span>
                </div>
                <h1 className={styles.title}>{article.title}</h1>
            </header>

            <div className={styles.content}>
                <p className={styles.lead}>
                    {article.keyword} is a common concern. This comprehensive guide covers everything you need to know about {article.page.toLowerCase()}.
                </p>

                <h2>Understanding the Basics</h2>
                <p>
                    Anxiety manifests differently for everyone. Whether you are experiencing physical symptoms or persistent worry, it is important to acknowledge these feelings.
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                </p>

                <h2>Common Signs & Symptoms</h2>
                <ul>
                    <li>Restlessness or feeling wound-up</li>
                    <li>Easily fatigued</li>
                    <li>Difficulty concentrating</li>
                    <li>Irritability</li>
                    <li>Muscle tension</li>
                    <li>Sleep disturbance</li>
                </ul>

                <h2>When to Seek Help</h2>
                <p>
                    If these feelings persist and interfere with your daily life, it may be time to speak with a professional.
                    Remember, seeking help is a sign of strength, not weakness.
                </p>
            </div>
        </article>
    );
}
