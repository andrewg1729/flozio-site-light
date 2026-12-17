# Pasta UI Pro: paid and unavailable scope

Status: excluded from the free source-completion denominator. Public repository documentation identifies Pro as a paid, token-authenticated private shadcn registry. No Pro component source was available in the pinned public checkout, so no paid behavior or flavor is inferred.

The public `pastaui-pro` agent skill enumerates 116 installable IDs (the identifiers below are a discovery inventory only). An official public article at the same pinned revision states that the private Pro registry contains 118 items. The 116-vs-118 count discrepancy is unresolved; the two additional registry records cannot be identified from available source. Exact source must be read after authenticated access is available.

## Public skill inventory (116 named IDs)

### Blocks
- Cards: `cards-02`, `cards-01`
- Testimonials: `testimonial-02`, `testimonial-section`
- Pricing Card: `pricing-card-04`, `pricing-card-03`, `pricing-card-02`
- Bento Grid: `bento-grid-06`, `bento-grid-05`, `bento-grid-04`, `bento-grid-03`, `bento-grid-02`, `bento-grid-01`
- Changelog: `changelog-02`, `changelog-01`
- Comparison: `comparison-05`, `comparison-04`, `comparison-03`, `comparison-02`, `comparison-01`
- Contact: `contact-06`, `contact-05`, `contact-04`, `contact-03`, `contact-02`, `contact-01`
- Call to Action: `cta-03`, `cta-02`, `cta-01`
- Dashboard: `dashboard-02`, `dashboard-01`
- Footer: `footer-06`, `footer-05`, `footer-04`, `footer-03`, `footer-02`, `footer-01`
- FAQ: `faq-05`, `faq-04`, `faq-03`, `faq-02`, `faq-01`
- How It Works: `how-it-works-03`, `how-it-works-02`, `how-it-works-01`
- Integrations: `integrations-03`, `integrations-02`, `integrations-01`
- Logo Cloud: `logo-cloud-01`
- 404: `not-found-04`, `not-found-03`, `not-found-02`, `not-found-01`
- Features: `features-05`, `features-04`, `features-03`, `features-02`
- Navbar: `navbar-03`, `navbar-02`, `navbar-01`
- Sidebar: `sidebar-01`
- Sign In: `sign-in-03`, `sign-in-02`, `sign-in-01`
- Stats: `stats-04`, `stats-03`, `stats-02`
- Table: `table-01`
- Team: `team-05`, `team-04`, `team-03`, `team-02`, `team-01`
- Waitlist: `waitlist-03`, `waitlist-02`, `waitlist-01`
- Hero Sections: `hero-section-15`, `hero-section-14`, `hero-section-13`, `hero-section-12`, `hero-section-11`, `hero-section-10`, `hero-section-09`, `hero-section-08`, `hero-section-07`, `hero-section-06`, `hero-section-05`, `hero-section-04`, `hero-section-03`, `hero-section-02`, `hero-section-01`
- Backgrounds: `background-08`, `background-07`, `background-06`, `background-05`, `background-04`, `background-03`, `background-02`, `background-01`

### AI
- Agent Workspace: `agent-01`
- Composers: `composer-glow`
- Chat: `chat-01`
- Image generation: `image-gen-01`

### Components
- Fan Gallery: `fan-gallery`
- Usage Limits Card: `usage-limits-card`
- Context Usage Card: `context-usage-card`
- Agent Composer: `agent-composer`
- Infinite Gallery: `infinite-gallery`
- Endless Carousel: `endless-carousel`
- Orbit Gallery: `orbit-gallery`
- Marquee: `marquee`
- Cards Stack: `cards-stack`
- Masonry Grid: `masonry-grid`
- Notification Stack: `notification-stack`
- Status Badge: `status-badge`
- Todo List: `todo-list`

## Evidence

- Public skill: `skills/pastaui-pro/SKILL.md`, SHA-256 `657e88baddef0ec96c354d88cd4ac0f8557ea520d44ceb92dfd5f420da25e4315`; [pinned source](https://github.com/syeddhasnainn/pastaui/blob/1f6de38bf4dc82cf17bb662361b3c03bebbfc4d4/skills/pastaui-pro/SKILL.md). It states Pro is paid, uses a personal token and private registry, and lists installable IDs.
- Public catalog note: `src/content/blog/premium-shadcn-blocks.md`, SHA-256 `e56a8a08d371e48e4a68e9abe1cc1bc08fd759a463cf7189876d66d1a2dabbc8`; [pinned source](https://github.com/syeddhasnainn/pastaui/blob/1f6de38bf4dc82cf17bb662361b3c03bebbfc4d4/src/content/blog/premium-shadcn-blocks.md). Its editorial metadata says the private Pro catalog was counted at 118 items.
- Registry setup in the skill points to `https://pro.pastaui.com/r/{name}.json` with a bearer token. The public workspace includes no Pro registry payloads or component source.
