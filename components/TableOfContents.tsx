'use client';
import { useEffect, useState } from 'react';
import styles from './TableOfContents.module.css';

export default function TableOfContents() {
    const [activeId, setActiveId] = useState<string>('');
    const [headings, setHeadings] = useState<{ id: string; text: string; level: number }[]>([]);

    useEffect(() => {
        // Find all H2s and H3s inside the article content
        const elements = Array.from(document.querySelectorAll('article h2, article h3'));
        const items = elements.map((elem) => {
            if (!elem.id) {
                elem.id = elem.textContent?.toLowerCase().replace(/[^a-z0-9]+/g, '-') || '';
            }
            return {
                id: elem.id,
                text: elem.textContent || '',
                level: parseInt(elem.tagName.substring(1)),
            };
        });
        setHeadings(items);

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setActiveId(entry.target.id);
                    }
                });
            },
            { rootMargin: '-10% 0px -80% 0px' }
        );

        elements.forEach((elem) => observer.observe(elem));

        return () => observer.disconnect();
    }, []);

    if (headings.length === 0) return null;

    return (
        <nav className={styles.toc}>
            <h4 className={styles.title}>Table of Contents</h4>
            <ul className={styles.list}>
                {headings.map((heading) => (
                    <li
                        key={heading.id}
                        className={`${styles.item} ${heading.level === 3 ? styles.indent : ''} ${activeId === heading.id ? styles.active : ''}`}
                    >
                        <a
                            href={`#${heading.id}`}
                            onClick={(e) => {
                                e.preventDefault();
                                document.getElementById(heading.id)?.scrollIntoView({ behavior: 'smooth' });
                                setActiveId(heading.id);
                            }}
                        >
                            {heading.text}
                        </a>
                    </li>
                ))}
            </ul>
        </nav>
    );
}
