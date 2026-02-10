'use client';
import { useState, useEffect } from 'react';
import styles from './page.module.css';

export default function BreathingTool() {
    const [isActive, setIsActive] = useState(false);
    const [phase, setPhase] = useState<'Inhale' | 'Hold' | 'Exhale' | 'Ready'>('Ready');
    const [text, setText] = useState('Press Start');

    useEffect(() => {
        let timeout: NodeJS.Timeout;

        if (isActive) {
            const runCycle = () => {
                // Inhale (4s)
                setPhase('Inhale');
                setText('Inhale...');

                timeout = setTimeout(() => {
                    // Hold (7s)
                    setPhase('Hold');
                    setText('Hold...');

                    timeout = setTimeout(() => {
                        // Exhale (8s)
                        setPhase('Exhale');
                        setText('Exhale...');

                        timeout = setTimeout(() => {
                            runCycle(); // Loop
                        }, 8000);
                    }, 7000);
                }, 4000);
            };

            runCycle();
        } else {
            setPhase('Ready');
            setText('Press Start');
        }

        return () => clearTimeout(timeout);
    }, [isActive]);

    return (
        <div className={styles.container}>
            <h1 className={styles.title}>4-7-8 Breathing</h1>

            <div className={styles.visualizerContainer}>
                <div className={`${styles.circle} ${styles[phase.toLowerCase()]}`}>
                    <span className={styles.instruction}>{text}</span>
                </div>
            </div>

            <button
                className={styles.controlBtn}
                onClick={() => setIsActive(!isActive)}
            >
                {isActive ? 'Stop Exercise' : 'Start Exercise'}
            </button>

            <div className={styles.info}>
                <p><strong>Inhale</strong> through your nose for 4 seconds.</p>
                <p><strong>Hold</strong> your breath for 7 seconds.</p>
                <p><strong>Exhale</strong> through your mouth for 8 seconds.</p>
            </div>
        </div>
    );
}
