// Static hits data for demo - in production this would come from API
const STATIC_HITS = [
    {
        slug: 'credit-score-recovery',
        title: 'How I Fixed My 580 Credit Score in 6 Months',
        excerpt: 'A Reddit user shares the 3-step process that boosted their score by 120 points.',
        source: 'Reddit',
        date: 'Dec 18',
        url: 'https://reddit.com/r/personalfinance'
    },
    {
        slug: 'emergency-fund',
        title: 'The $500 Emergency Fund Router That Saved Me',
        excerpt: 'How to allocate emergency funds across 3 buckets to cover any crisis.',
        source: 'Hacker News',
        date: 'Dec 17',
        url: 'https://news.ycombinator.com'
    },
    {
        slug: 'side-hustle-2026',
        title: 'High ROI Side Hustles for 2026',
        excerpt: 'Skills you can learn for $500+/month with 5 hours/week.',
        source: 'Indie Hackers',
        date: 'Dec 18',
        url: 'https://indiehackers.com'
    }
];

// Available guides for search
const GUIDES = [
    { id: 'credit-score-recovery', title: 'How I Fixed My 580 Credit Score', excerpt: '3-step process with free methods', keywords: ['credit', 'score', 'fix', 'recovery', '580', '700', 'fico'], url: '/credit-score-recovery' },
    { id: 'emergency-fund', title: 'Emergency Fund Strategy', excerpt: '3-bucket system for any crisis', keywords: ['emergency', 'fund', 'financial', 'safety', 'money', 'savings'], url: '/emergency-fund' },
    { id: 'side-hustle-2026', title: 'Side Hustles for 2026', excerpt: '$500+/month with 5 hours/week', keywords: ['side', 'hustle', 'income', 'extra', 'money', '2026', 'work'], url: '/side-hustle-2026' },
    { id: 'budget-template', title: 'Budget Template', excerpt: '5-category system', keywords: ['budget', 'template', 'personal finance', 'save', 'money'], url: '/budget-template' },
    { id: 'invest-for-beginners', title: 'Investing for Beginners', excerpt: '3-fund portfolio', keywords: ['investing', 'beginners', 'portfolio', 'stock', 'market', 'etf'], url: '/invest-for-beginners' },
    { id: 'debt-payoff', title: 'Debt Payoff Strategy', excerpt: 'Snowball and avalanche', keywords: ['debt', 'payoff', 'credit card', 'student loan', 'snowball', 'avalanche'], url: '/debt-payoff' }
];

// Fetch and display daily hits
async function loadDailyHits() {
    const container = document.getElementById('dailyHits');
    container.innerHTML = '<p>Loading today\'s hits...</p>';
    
    container.innerHTML = STATIC_HITS.map(hit => `
        <article class="hit-card">
            <h3><a href="/${hit.slug}">${hit.title}</a></h3>
            <div class="meta">
                <span class="source-badge">${hit.source}</span>
                <span style="margin-left: 8px; color: #888;">• ${hit.date}</span>
            </div>
            <p>${hit.excerpt}</p>
            <a href="${hit.url}" target="_blank" rel="noopener">Read full story →</a>
        </article>
    `).join('');
}

// Search functionality with suggestions
document.getElementById('searchInput').addEventListener('input', handleSearchInput);

function handleSearchInput(e) {
    const query = e.target.value.trim();
    const suggestionsEl = document.getElementById('searchSuggestions');
    
    if (query.length < 2) {
        suggestionsEl.innerHTML = '';
        return;
    }
    
    const q = query.toLowerCase();
    const matches = GUIDES.filter(g => 
        g.title.toLowerCase().includes(q) ||
        g.keywords.some(k => k.includes(q))
    ).slice(0, 5);
    
    if (matches.length === 0) {
        suggestionsEl.innerHTML = '<div class="no-results">No matches</div>';
        return;
    }
    
    suggestionsEl.innerHTML = matches.map(g => `
        <div class="suggestion-item" onclick="window.location.href='${g.url}'">
            ${g.title}
        </div>
    `).join('');
}

// Form submission
document.getElementById('searchForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const query = document.getElementById('searchInput').value.trim();
    if (query) {
        // Try to find exact match
        const guide = GUIDES.find(g => 
            g.title.toLowerCase().includes(query.toLowerCase()) ||
            g.keywords.includes(query.toLowerCase())
        );
        if (guide) {
            window.location.href = guide.url;
        } else {
            window.location.href = '/search?q=' + encodeURIComponent(query);
        }
    }
});

// Newsletter form handling
document.getElementById('newsletterForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const email = document.getElementById('emailInput').value.trim();
    const msgEl = document.getElementById('newsletterMsg');
    
    if (email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        // For now, just show success message
        // In production: submit to Mailchimp API
        msgEl.innerHTML = 'Thanks! Check your email to confirm.';
        msgEl.style.color = '#28a745';
        msgEl.style.fontWeight = '600';
    } else {
        msgEl.innerHTML = 'Please enter a valid email.';
        msgEl.style.color = '#dc3545';
    }
});

loadDailyHits();