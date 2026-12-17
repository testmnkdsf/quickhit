export async function handler() {
    const hits = [
        {
            slug: 'credit-score-recovery',
            title: 'How I Fixed My 580 Credit Score in 6 Months',
            excerpt: 'A Reddit user shares the 3-step process that boosted their score by 120 points.',
            source: 'Reddit',
            date: '2026-12-18',
            url: 'https://reddit.com/r/personalfinance/comments/xyz'
        },
        {
            slug: 'emergency-fund',
            title: 'The $500 Emergency Fund Router That Saved Me',
            excerpt: 'How to allocate emergency funds across 3 buckets to cover any crisis.',
            source: 'Hacker News',
            date: '2026-12-17',
            url: 'https://news.ycombinator.com/item?id=abc'
        },
        {
            slug: 'side-hustle-2026',
            title: 'High ROI Side Hustles for 2026',
            excerpt: 'Skills you can learn for $500+/month with 5 hours/week.',
            source: 'Indie Hackers',
            date: '2026-12-18',
            url: 'https://indiehackers.com/post/side-hustles-2026'
        }
    ];
    
    return {
        statusCode: 200,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(hits)
    };
}