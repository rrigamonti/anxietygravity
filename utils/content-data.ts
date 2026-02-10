export interface Article {
    cluster: string;
    page: string;
    keyword: string;
    title: string;
    emotionalTheme: string;
    intent: string;
    slug: string;
    content?: string; // Placeholder for now
}

export const articles: Article[] = [
    {
        cluster: 'Specific symptoms',
        page: 'Anxiety Symptoms',
        keyword: 'anxiety symptoms',
        title: 'Anxiety symptoms: Signs, Causes and When to Seek Help',
        emotionalTheme: 'awareness',
        intent: 'Informational',
        slug: 'anxiety-symptoms'
    },
    {
        cluster: 'Disorders',
        page: 'Anxiety Disorders',
        keyword: 'anxiety disorder',
        title: 'Anxiety disorder: Overview, Symptoms and Treatments',
        emotionalTheme: 'awareness',
        intent: 'Informational',
        slug: 'anxiety-disorders'
    },
    {
        cluster: 'Understanding',
        page: 'What Is Anxiety',
        keyword: 'anxiety attacks',
        title: 'Anxiety attacks: Signs, Triggers and What to Do',
        emotionalTheme: 'awareness',
        intent: 'Informational',
        slug: 'what-is-anxiety'
    },
    {
        cluster: 'Managing & coping',
        page: 'How to Calm Anxiety',
        keyword: 'how to calm anxiety fast',
        title: 'How to calm anxiety fast: Practical Tips That Actually Work',
        emotionalTheme: 'control',
        intent: 'Informational',
        slug: 'how-to-calm-anxiety'
    },
    {
        cluster: 'Specific symptoms',
        page: 'Physical Symptoms',
        keyword: 'physical symptoms of anxiety',
        title: 'Physical symptoms of anxiety: Signs, Causes and When to Seek Help',
        emotionalTheme: 'awareness',
        intent: 'Informational',
        slug: 'physical-symptoms'
    },
    {
        cluster: 'Disorders',
        page: 'Generalized Anxiety',
        keyword: 'generalized anxiety disorder',
        title: 'Generalized anxiety disorder: Overview, Symptoms and Treatments',
        emotionalTheme: 'awareness',
        intent: 'Informational',
        slug: 'generalized-anxiety'
    },
    {
        cluster: 'Managing & coping',
        page: 'Managing Anxiety',
        keyword: 'how to manage anxiety',
        title: 'How to manage anxiety: Practical Tips That Actually Work',
        emotionalTheme: 'control',
        intent: 'Informational',
        slug: 'managing-anxiety'
    }
];

export const clusters = Array.from(new Set(articles.map(a => a.cluster)));
