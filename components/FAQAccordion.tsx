'use client';
import { useState } from 'react';
import styles from './FAQAccordion.module.css';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface FAQItem {
    question: string;
    answer: string;
}

export default function FAQAccordion({ items }: { items: FAQItem[] }) {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const toggle = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <div className={styles.container}>
            <h2 className={styles.heading}>Frequently Asked Questions</h2>
            <div className={styles.list}>
                {items.map((item, index) => (
                    <div key={index} className={styles.item}>
                        <button
                            className={styles.question}
                            onClick={() => toggle(index)}
                            aria-expanded={openIndex === index}
                        >
                            {item.question}
                            {openIndex === index ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                        </button>
                        <div
                            className={`${styles.answer} ${openIndex === index ? styles.open : ''}`}
                        >
                            <div className={styles.answerContent}>
                                {item.answer}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
