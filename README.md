# QuickHit - Money Tips That Work

## What It Is
A content aggregator site that curates real financial advice from Reddit, Hacker News, Twitter and organizes it for SEO/search traffic.

**Current Status**: MVP live with 6 SEO-optimized guides + daily hits page.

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

## Current Pages (6 guides)
- `/` - Home with search and daily hits
- `/credit-score-recovery` - Fix credit score fast (Reddit-sourced)
- `/emergency-fund` - 3-bucket emergency fund system
- `/side-hustle-2026` - High ROI side hustles for 2026
- `/budget-template` - 5-category budget that actually works
- `/invest-for-beginners` - 3-fund portfolio for beginners
- `/debt-payoff` - Hybrid snowball/avalanche method
- `/hits` - Daily hits page with curation
- `/search?q=` - Search results
- `/about` - Who/why we exist

## Content Roadmap
- Week 1: 10 core guides (credit, emergency fund, side hustles, budgeting)
- Week 2: Daily hits curation automation
- Week 3: Email newsletter integration
- Week 4: Affiliate links for relevant products (credit monitoring, banking)

## Monetization
- Affiliate links (credit monitoring, banking)
- Sponsored hits (relevant to audience)
- Premium newsletter tier

## Key SEO Targets
- "how to fix credit score fast" - Medium competition, high intent
- "emergency fund strategy" - Medium competition
- "side hustle ideas 2026" - Low competition, seasonal spike
- "budget template 2026" - Medium competition
- "investing for beginners" - High competition, high volume
- "debt payoff strategy" - High competition, high intent

## Quick Deployment Checklist
- [ ] Create Netlify account
- [ ] Connect GitHub repo
- [ ] Set build settings
- [ ] Add custom domain (CNAME file included)
- [ ] Add Netlify auth token to GitHub Actions secrets