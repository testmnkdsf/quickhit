// Fetch and display daily hits
async function loadDailyHits() {
    const container = document.getElementById('dailyHits');
    container.innerHTML = '<p>Loading today\'s hits...</p>';
    
    try {
        const res = await fetch('/api/hits');
        const hits = await res.json();
        
        if (hits.length === 0) {
            container.innerHTML = '<p>No hits today. Check back tomorrow!</p>';
            return;
        }
        
        container.innerHTML = hits.map(hit => `
            <article class="hit-card">
                <h3><a href="/hit/${encodeURIComponent(hit.slug)}">${hit.title}</a></h3>
                <div class="meta">
                    <span class="source-badge">${hit.source}</span>
                    <span style="margin-left: 8px; color: #888;">• ${hit.date}</span>
                </div>
                <p>${hit.excerpt}</p>
                <a href="${hit.url}" target="_blank" rel="noopener">Read full story →</a>
            </article>
        `).join('');
    } catch (e) {
        container.innerHTML = '<p>Unable to load hits right now.</p>';
    }
}

// Search functionality
document.getElementById('searchForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const query = document.getElementById('searchInput').value.trim();
    if (query) {
        window.location.href = `/search?q=${encodeURIComponent(query)}`;
    }
});

loadDailyHits();