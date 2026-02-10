'use client';
import { useState } from 'react';
import styles from './page.module.css';
import { Eye, Hand, Ear, Coffee, Utensils } from 'lucide-react'; // Simulating icons

const steps = [
    {
        number: 5,
        title: "Things you can SEE",
        description: "Look around you. Notice 5 things you can see right now.",
        icon: <Eye size={48} />,
        color: "#E3B5A4"
    },
    {
        number: 4,
        title: "Things you can TOUCH",
        description: "Notice 4 things you can feel. The fabric of your clothes, the table, the air on your skin.",
        icon: <Hand size={48} />,
        color: "#96BBBB"
    },
    {
        number: 3,
        title: "Things you can HEAR",
        description: "Listen carefully. Can you hear a clock ticking, traffic outside, or your own breath?",
        icon: <Ear size={48} />,
        color: "#E67E22"
    },
    {
        number: 2,
        title: "Things you can SMELL",
        description: "Notice smells around you. Or simply think of 2 favorite smells.",
        icon: <Coffee size={48} />,
        color: "#F1C40F"
    },
    {
        number: 1,
        title: "Thing you can TASTE",
        description: "Notice the taste in your mouth. Or sip some water.",
        icon: <Utensils size={48} />,
        color: "#AF7AC5"
    }
];

export default function GroundingTool() {
    const [currentStep, setCurrentStep] = useState(0);
    const [isComplete, setIsComplete] = useState(false);

    const handleNext = () => {
        if (currentStep < steps.length - 1) {
            setCurrentStep(currentStep + 1);
        } else {
            setIsComplete(true);
        }
    };

    const handleReset = () => {
        setCurrentStep(0);
        setIsComplete(false);
    };

    return (
        <div className={styles.container}>
            <h1 className={styles.title}>5-4-3-2-1 Grounding</h1>

            {!isComplete ? (
                <div className={styles.card}>
                    <div className={styles.progress}>
                        {steps.map((_, i) => (
                            <div key={i} className={`${styles.dot} ${i <= currentStep ? styles.activeDot : ''}`} />
                        ))}
                    </div>

                    <div className={styles.content}>
                        <div className={styles.iconContainer} style={{ color: steps[currentStep].color }}>
                            {steps[currentStep].icon}
                        </div>

                        <h2 className={styles.stepNumber}>Find {steps[currentStep].number}</h2>
                        <h3 className={styles.stepTitle}>{steps[currentStep].title}</h3>
                        <p className={styles.description}>{steps[currentStep].description}</p>
                    </div>

                    <button className={styles.nextBtn} onClick={handleNext}>
                        {currentStep === steps.length - 1 ? 'Finish' : 'Next Step'}
                    </button>
                </div>
            ) : (
                <div className={styles.completeCard}>
                    <h2 className={styles.completeTitle}>You did great.</h2>
                    <p>Take a deep breath. How do you feel?</p>
                    <button className={styles.resetBtn} onClick={handleReset}>Start Over</button>
                </div>
            )}
        </div>
    );
}
