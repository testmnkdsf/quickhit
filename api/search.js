// Search endpoint - returns hits matching query
export async function handler({ query }) {
    const hits = await getHits();
    const q = query.toLowerCase();
    
    const filtered = hits.filter(h => 
        h.title.toLowerCase().includes(q) ||
        h.excerpt.toLowerCase().includes(q) ||
        h.tags?.some(t => t.toLowerCase().includes(q))
    );
    
    return { hits: filtered.slice(0, 20) };
}

async function getHits() {
    // In production, this would fetch from Reddit API, HN, etc.
    // For MVP, return static curated hits
    return [
        {
            slug: 'credit-score-recovery-plan',
            title: 'How I Fixed My 580 Credit Score in 6 Months',
            excerpt: 'A Reddit user shares the exact 3-step process that boosted their score by 120 points.',
            source: 'Reddit',
            date: '2026-12-18',
            tags: ['credit', 'scoring', 'recovery'],
            url: 'https://reddit.com/r/personalfinance/comments/xyz'
        },
        {
            slug: 'emergency-fund-router',
            title: 'The $500 Emergency Fund Router That Saved Me',
            excerpt: 'How to allocate emergency funds across 3 buckets to cover any crisis.',
            source: 'Hacker News',
            date: '2026-12-17',
            tags: ['emergency', 'budget', 'finance'],
            url: 'https://news.ycombinator.com/item?id=abc'
        }
    ];
}