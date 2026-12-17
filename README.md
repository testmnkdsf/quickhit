# QuickHit - Money Tips That Work

## What It Is
A content aggregator site that curates real financial advice from Reddit, Hacker News, Twitter and organizes it for SEO/search traffic.

## Traffic Strategy
1. **SEO-optimized guides** for high-intent queries (credit score, emergency fund, side hustles)
2. **Daily hits page** - fresh content that gets returned visitors
3. **Search functionality** - keeps users on site, increases pages/session

## Tech Stack
- Pure HTML/CSS/JS (no framework)
- Deployed on Netlify (free tier)
- API via Netlify Functions
- Future: Add Airtable/Notion backend for content

## How to Deploy
1. Connect this repo to Netlify
2. Build settings:
   - Publish directory: `.`
   - Build command: `echo 'Static build complete'`

## Content Roadmap
- Week 1: 10 core guides (credit, emergency fund, side hustles, budgeting)
- Week 2: Daily hits curation automation
- Week 3: Email newsletter integration
- Week 4: Affiliate links for relevant products (credit monitoring, banking)

## Monetization
- Affiliate links (credit monitoring, banking)
- Sponsored hits (relevant to audience)
- Premium newsletter tier

## Key Pages
- `/` - Home with search and daily hits
- `/hits/*` - Individual guides (SEO-targeted)
- `/search?q=` - Search results
- `/about` - Who/why we exist