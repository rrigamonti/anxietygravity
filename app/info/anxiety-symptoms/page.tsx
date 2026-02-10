import Image from 'next/image';
import Link from 'next/link';
import { Metadata } from 'next';
import styles from './page.module.css';
import TableOfContents from '@/components/TableOfContents';
import FAQAccordion from '@/components/FAQAccordion';

// Force static generation
export const dynamic = 'force-static';

export const metadata: Metadata = {
    title: 'Anxiety Symptoms: The Definitive Guide (UK) | Calm & Coping',
    description: 'A medically-backed, comprehensive guide to every physical, mental, and behavioural symptom of anxiety. From heart palpitations to derealisation.',
    openGraph: {
        title: 'Anxiety Symptoms: A Complete Body & Mind Breakdown',
        description: 'Understanding the biology of fear. Why do you feel dizzy? Why does your chest hurt? We explain it all.',
        images: ['/anxiety_hero_nature.svg'],
    },
};

const faqItems = [
    {
        question: "Can anxiety cause physical pain?",
        answer: "Absolutely. The muscle tension caused by the 'fight or flight' response can lead to chronic headaches, back pain, and even sharp chest pains. Your body is physically bracing for impact, which is exhausting and painful over time."
    },
    {
        question: "How long can an anxiety attack last?",
        answer: "Most panic attacks peak within 10 minutes and rarely last longer than 30 minutes. However, the residual feeling of 'high anxiety' or being 'on edge' can last for hours or even days after the event, known as the 'anxiety hangover'."
    },
    {
        question: "Is anxiety hereditary?",
        answer: "Research suggests a genetic component. If a close family member has an anxiety disorder, you are more likely to develop one. However, life experiences and environment play an equally massive role."
    },
    {
        question: "Can anxiety make you pass out?",
        answer: "It is noticeably rare to pass out from a panic attack, because your blood pressure usually rises during anxiety. Fainting is caused by a drop in blood pressure. However, hyperventilating can make you feel extremely lightheaded and dizzy, mimicking the sensation of fainting."
    }
];

export default function AnxietySymptomsPage() {
    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'MedicalWebPage',
        name: 'Anxiety Symptoms: The Definitive Guide',
        description: 'Comprehensive guide to anxiety symptoms including physical, psychological, and behavioural effects.',
        medicalAudience: 'Patients',
        about: {
            '@type': 'MedicalCondition',
            name: 'Anxiety Disorder',
            possibleTreatment: [
                { '@type': 'MedicalTherapy', name: 'CBT' },
                { '@type': 'MedicalTherapy', name: 'Medication' }
            ]
        }
    };

    return (
        <article className={styles.container}>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />

            {/* Hero Section */}
            <div className={styles.heroWrapper}>
                <Image
                    src="/anxiety_hero_nature.svg"
                    alt="Abstract calm visualisation"
                    fill
                    className={styles.heroImage}
                    priority
                />
                <div className={styles.heroOverlay}>
                    <span className={styles.label}>Medical Guide</span>
                    <h1 className={styles.title}>Anxiety Symptoms: The Definitive Guide to What You’re Feeling</h1>
                    <p className={styles.lead}>
                        It affects 8 million people in the UK, yet we still fear the symptoms. From the "weird" brain zaps to the terrifying chest pains, here is exactly what your body is doing—and why.
                    </p>
                </div>
            </div>

            <div className={styles.layout}>
                {/* Sidebar TOC */}
                <aside className={styles.sidebar}>
                    <TableOfContents />
                </aside>

                {/* Main Content */}
                <div className={styles.mainContent}>

                    <section id="introduction">
                        <p className={styles.introText}>
                            If you have ever sat in a GP waiting room, convinced your racing heart was a heart attack, only to be told "it's just anxiety"—this guide is for you.
                        </p>
                        <p>
                            The phrase "just anxiety" is one of the most damaging in medicine. It implies the symptoms aren't real. But the churning stomach, the dizziness, and the air hunger are <strong>physically real</strong>. They are not "all in your head"; they are very much in your body.
                        </p>
                        <p>
                            In this definitive guide, we will break down the biology of fear, exploring every system in your body to demystify why you feel this way.
                        </p>
                    </section>

                    <section id="biology-of-fear">
                        <h2>The Biology of Fear (The "Why")</h2>
                        <p>
                            To stop fearing the symptoms, you must understand the mechanism. It begins in the <strong>Amygdala</strong>—the primitive part of your brain responsible for survival.
                        </p>
                        <p>
                            When the Amygdala senses danger (a bear, a car crash, or sadly, an unchecked work email), it triggers the <strong>Sympathetic Nervous System</strong>. This is the "Fight or Flight" response.
                        </p>

                        <div className={styles.infographicWrapper}>
                            <Image
                                src="/anxiety_cycle.svg"
                                alt="The Cycle of Anxiety Diagram"
                                width={800}
                                height={400}
                                className={styles.infographic}
                            />
                        </div>

                        <p>
                            Your body dramatically dumps adrenaline and cortisol into your bloodstream. This is not a mistake; it is a feature. Evolution designed this to save your life.
                        </p>
                        <ul>
                            <li><strong>Heart beats faster:</strong> To pump blood to your major muscles (so you can run).</li>
                            <li><strong>Breathing quickens:</strong> To oxygenate that blood.</li>
                            <li><strong>Digestion stops:</strong> Digestion takes energy; survival takes priority.</li>
                            <li><strong>Pupils dilate:</strong> To see the threat better.</li>
                        </ul>
                        <p>
                            <strong>The Glitch:</strong> Modern anxiety is a false alarm. Your body prepares to fight a tiger, but you are sitting on the train. All that energy has nowhere to go, so it manifests as shaking, palpitations, and terror.
                        </p>
                    </section>

                    <section id="physical-symptoms">
                        <h2>Physical Symptoms by Body System</h2>
                        <div className={styles.infographicWrapper}>
                            <Image
                                src="/anxiety_body_map.svg"
                                alt="Body map of anxiety symptoms"
                                width={800}
                                height={900}
                                className={styles.infographic}
                            />
                        </div>

                        <h3 id="cardiovascular-system">Cardiovascular System</h3>
                        <p>The heart is usually the first thing people notice.</p>
                        <ul>
                            <li>
                                <strong>Palpitations & Ectopic Beats:</strong> You might feel a "thump" or a skipped beat. This is adrenaline interfering with the heart's electrical signals. It is terrifying, but usually benign.
                            </li>
                            <li>
                                <strong>Blood Pressure Spikes:</strong> During panic, BP can skyrocket. This is temporary but can cause a "wooshing" sound in your ears (pulsatile tinnitus).
                            </li>
                            <li>
                                <strong>Chest Pain:</strong> Tight muscle walls in the chest can mimic cardiac pain. <em>Note: Always get chest pain checked by a doctor first to rule out issues.</em>
                            </li>
                        </ul>

                        <h3 id="respiratory-system">Respiratory System</h3>
                        <p>Ever feel like you can't take a deep breath?</p>
                        <ul>
                            <li>
                                <strong>Air Hunger:</strong> The sensation that you aren't getting enough oxygen. Paradoxically, this is because you are breathing <em>too much</em> (hyperventilating), expelling too much CO2.
                            </li>
                            <li>
                                <strong>Globus Hystericus:</strong> A feeling of a lump in your throat or difficulty swallowing. This is simply the muscles in your throat tightening due to stress.
                            </li>
                        </ul>

                        <h3 id="digestive-system">Digestive System (The Gut-Brain Axis)</h3>
                        <p>The gut is often called the "second brain" because it is full of serotonin receptors.</p>
                        <ul>
                            <li><strong>Nausea & "Butterflies":</strong> Blood is diverted away from the stomach to the muscles, leaving you feeling sick.</li>
                            <li><strong>IBS Links:</strong> Chronic anxiety creates chronic inflammation in the gut, leading to diarrhoea or constipation.</li>
                        </ul>

                        <h3 id="neurological-sensory">Neurological & Sensory</h3>
                        <p>These are the "weird" symptoms that make people fear for their sanity.</p>
                        <ul>
                            <li><strong>Brain Zaps:</strong> A sudden feeling of an electric shock in the head.</li>
                            <li><strong>Dizziness:</strong> Caused by the change in blood pressure and breathing.</li>
                            <li><strong>Photophobia:</strong> Sensitivity to bright lights due to dilated pupils.</li>
                        </ul>
                    </section>

                    <section id="psychological-emotional">
                        <h2>Psychological & Emotional Symptoms</h2>

                        <h3 id="cognitive-loop">The Cognitive Loop</h3>
                        <p>
                            Anxiety affects <em>how</em> you think, not just what you think. You might experience <strong>Racing Thoughts</strong>, where ideas move too fast to catch. Or <strong>Catastrophising</strong>, where your brain automatically jumps to the worst-case scenario (e.g., headache = brain tumour).
                        </p>

                        <h3 id="dissociation">Dissociation (DP/DR)</h3>
                        <p>
                            This is a protective mechanism where the brain "zooms out" from reality because the stress is too high.
                        </p>
                        <ul>
                            <li><strong>Derealisation:</strong> The world looks 2D, fake, or cartoonish.</li>
                            <li><strong>Depersonalisation:</strong> You feel like a robot or that you don't recognise your own reflection.</li>
                        </ul>
                    </section>

                    <section id="behavioural-changes">
                        <h2>Behavioural Changes</h2>
                        <p>Anxiety changes how we act, often in ways we don't notice.</p>
                        <ul>
                            <li><strong>Avoidance:</strong> Cancelling plans or avoiding places where you previously had a panic attack. This is the root of Agoraphobia.</li>
                            <li><strong>Safety Behaviours:</strong> Little rituals you rely on, like carrying a water bottle everywhere, sitting near the exit, or constantly checking your phone.</li>
                            <li><strong>Reassurance Seeking:</strong> Asking loved ones "Am I okay?" repeatedly, or obsessive Googling of symptoms.</li>
                        </ul>
                    </section>

                    <section id="anxiety-at-night">
                        <h2>Anxiety at Night (Nocturnal Panic)</h2>
                        <p>
                            Why does it always get worse at night? When the distractions of the day fade, your brain has space to worry. You might experience <strong>Hypnic Jerks</strong>—that sudden "falling" sensation just as you drift off. This is a burst of adrenaline because your brain misinterpreted relaxing muscles as "falling".
                        </p>
                    </section>

                    <section id="triggers">
                        <h2>Triggers: What Sets It Off?</h2>
                        <p>Sometimes anxiety is random, but often there is a chemical trigger:</p>
                        <ul>
                            <li><strong>Caffeine:</strong> A stimulant that mimics adrenaline.</li>
                            <li><strong>Alcohol ("Hangxiety"):</strong> As alcohol wears off, your brain spikes its glutamate (alertness) levels to compensate for the sedation.</li>
                            <li><strong>Blood Sugar:</strong> Hypoglycaemia (low blood sugar) causes shaking and irritability that mimics panic.</li>
                        </ul>
                    </section>

                    <section id="long-term-effects">
                        <h2>Long-Term Effects</h2>
                        <p>
                            Living in a chronic state of "high alert" is exhausting. Over months or years, untreated anxiety can lead to <strong>Burnout</strong>, suppressed immune system function (getting colds often), and chronic fatigue.
                        </p>
                        <p className={styles.hope}>
                            <strong>The good news?</strong> This damage is reversible. By lowering your baseline stress, your body can and will repair itself.
                        </p>
                    </section>

                    <section id="when-to-see-gp">
                        <h2>When to See a GP</h2>
                        <div className={styles.gpBox}>
                            <h3>Red Flags</h3>
                            <p>You should contact a medical professional if:</p>
                            <ul>
                                <li>Anxiety is affecting your work or relationships.</li>
                                <li>You have physical symptoms (chest pain) that haven't been medically cleared.</li>
                                <li>You are feeling suicidal desire or plans.</li>
                            </ul>
                            <div className={styles.resources}>
                                <p><strong>NHS 111:</strong> Non-emergency medical help.</p>
                                <p><strong>Samaritans (116 123):</strong> 24/7 listening service.</p>
                            </div>
                        </div>
                    </section>

                    <section id="faq">
                        <FAQAccordion items={faqItems} />
                    </section>

                </div>
            </div>
        </article>
    );
}
