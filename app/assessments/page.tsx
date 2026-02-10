'use client';
import { useState } from 'react';
import styles from './page.module.css';

const questions = [
    "Feeling nervous, anxious, or on edge",
    "Not being able to stop or control worrying",
    "Worrying too much about different things",
    "Trouble relaxing",
    "Being so restless that it is hard to sit still",
    "Becoming easily annoyed or irritable",
    "Feeling afraid, as if something awful might happen"
];

const options = [
    { label: "Not at all", value: 0 },
    { label: "Several days", value: 1 },
    { label: "More than half the days", value: 2 },
    { label: "Nearly every day", value: 3 }
];

export default function AssessmentPage() {
    const [answers, setAnswers] = useState<number[]>(Array(questions.length).fill(-1));
    const [showResult, setShowResult] = useState(false);

    const handleSelect = (index: number, value: number) => {
        const newAnswers = [...answers];
        newAnswers[index] = value;
        setAnswers(newAnswers);
    };

    const calculateScore = () => {
        if (answers.includes(-1)) return; // Ensure all answered
        setShowResult(true);
    };

    const totalScore = answers.reduce((a, b) => (b > -1 ? a + b : a), 0);

    const getResult = (score: number) => {
        if (score <= 4) return { level: "Minimal Anxiety", color: "#96BBBB", text: "Your score suggests minimal anxiety levels. Keep practicing self-care." };
        if (score <= 9) return { level: "Mild Anxiety", color: "#E3B5A4", text: "Your score suggests mild anxiety. Monitoring your triggers might be helpful." };
        if (score <= 14) return { level: "Moderate Anxiety", color: "#E67E22", text: "Your score suggests moderate anxiety. Consider exploring our coping tools or speaking to a professional." };
        return { level: "Severe Anxiety", color: "#C0392B", text: "Your score suggests severe anxiety. We strongly recommend speaking with a healthcare provider." };
    };

    const result = getResult(totalScore);
    const allAnswered = !answers.includes(-1);

    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <h1 className={styles.title}>GAD-7 Anxiety Assessment</h1>
                <p className={styles.subtitle}>
                    Over the last 2 weeks, how often have you been bothered by the following problems?
                </p>
            </header>

            {!showResult ? (
                <div className={styles.form}>
                    {questions.map((q, i) => (
                        <div key={i} className={styles.questionBlock}>
                            <p className={styles.questionText}>{i + 1}. {q}</p>
                            <div className={styles.options}>
                                {options.map((opt) => (
                                    <button
                                        key={opt.value}
                                        className={`${styles.optionBtn} ${answers[i] === opt.value ? styles.selected : ''}`}
                                        onClick={() => handleSelect(i, opt.value)}
                                    >
                                        {opt.label}
                                    </button>
                                ))}
                            </div>
                        </div>
                    ))}

                    <button
                        className={styles.submitBtn}
                        disabled={!allAnswered}
                        onClick={calculateScore}
                    >
                        Calculate My Score
                    </button>
                </div>
            ) : (
                <div className={styles.resultCard}>
                    <h2 className={styles.resultTitle}>Your Result</h2>
                    <div className={styles.scoreCircle} style={{ borderColor: result.color }}>
                        <span className={styles.scoreValue}>{totalScore}</span>
                        <span className={styles.scoreLabel}>/ 21</span>
                    </div>
                    <h3 className={styles.resultLevel} style={{ color: result.color }}>{result.level}</h3>
                    <p className={styles.resultText}>{result.text}</p>
                    <button className={styles.retryBtn} onClick={() => { setShowResult(false); setAnswers(Array(questions.length).fill(-1)); }}>
                        Take Test Again
                    </button>
                </div>
            )}
        </div>
    );
}
