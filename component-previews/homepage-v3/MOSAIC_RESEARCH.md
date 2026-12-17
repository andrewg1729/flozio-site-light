# Homepage v3 mosaic: feature-page inventory

Reviewed December 16, 2026. This revision changes only the existing mosaic's supplied labels, icons, metadata and destinations. It preserves the ClickUp `CuWallOfFeatures` grid, four main tiles, native surfaces, image inputs, responsive geometry and edge fade. No new feature pages were created.

**Current founder direction:** retain the exact original reference grid and Projects / Docs / Brain / Chat center tiles. Change only outer icons and labels. All 44 original outer cells remain in place; labels are at most two words, with distinct icon geometry. Preserve original buttons, nested paragraphs, wrappers, gray treatment and responsive behavior. No blank-cell substitutions, rearrangements or mosaic CSS overrides.

## Selection rule

A tile needs a distinct buyer job and enough confirmed product substance for a page explaining the problem, workflow, product evidence and benefit. A vendor name, connector variant, event/status, approval setting or tiny step does not establish a separate capability. A competitor's URL establishes a useful information-architecture precedent, not proof that Flozio supports the capability.

The founder confirmed forecasting, analytics/reporting, playbooks/battlecards, AI roleplay, parallel dialing, SMS, email tracking/templates, A/B testing, deliverability, mutual action plans and document tracking. **E-signatures and buying-signal/intent monitoring are excluded.** The contact-discovery database remains excluded. External CRM integration remains planned for launch.

## Primary research

| Competitor | Actual pages consulted | Relevant precedent |
| --- | --- | --- |
| Outreach | [Platform](https://www.outreach.ai/platform), [forecasting](https://www.outreach.ai/platform/features/forecasting), [mutual action plans](https://www.outreach.ai/platform/features/mutual-action-plans), [conversation intelligence](https://www.outreach.ai/platform/features/conversation-intelligence), [A/B sequence testing](https://support.outreach.io/support/solutions/articles/159000426166) | Engagement, deal intelligence, pipeline/forecasting, coaching and coordinated buyer plans have distinct stories. |
| Gong | [Platform](https://www.gong.io/platform), [sales enablement](https://www.gong.io/platform/sales-enablement-software) | Conversation evidence, engagement, forecasting and enablement serve different buyers/jobs. |
| Salesloft | [Platform overview](https://www.salesloft.com/platform-overview), [sales workflow](https://www.salesloft.com/platform/sales-workflow-software), [analytics](https://www.salesloft.com/platform/sales-analytics-software) | The daily action workspace, cadences, conversations, deals and analytics should not collapse into a generic AI tile. |
| HubSpot | [Product directory](https://www.hubspot.com/products), [meeting scheduler](https://www.hubspot.com/products/sales/schedule-meeting), [email tracking](https://www.hubspot.com/products/sales/email-tracking), [templates](https://www.hubspot.com/products/sales/email-templates-sales), [document tracking](https://www.hubspot.com/products/sales/document-tracking), [AI notetaker](https://www.hubspot.com/products/sales/ai-notetaker) | Meaningful narrower tools can merit pages. Calendar providers are supporting details within scheduling. The product directory is not a homepage layout to copy wholesale. |
| Nooks | [Platform](https://www.nooks.ai/), [dialer](https://www.nooks.ai/ai-dialer), [AI coaching](https://www.nooks.ai/ai-coaching), [published product inventory](https://www.nooks.ai/pricing) | Dialing, roleplay, coaching, sequencing and the virtual floor have substantive workflows. Their availability in Nooks does not imply Flozio offers all their subfeatures. |
| Orum | [Platform](https://www.orum.com/), [Sales Floor](https://www.orum.com/platform/salesfloor) | Shared calling, live team activity and motivation deserve more than a generic calling icon. |
| Apollo | [Sales engagement](https://www.apollo.io/product/sales-engagement), [dialer](https://www.apollo.io/product/dialer), [analytics](https://www.apollo.io/product/analytics), [deliverability](https://www.apollo.io/product/email-deliverability) | Power/parallel calling, engagement, measurement and deliverability are separable product stories. Do not import Apollo's database proposition. |
| Close | [Product directory](https://close.com/product), [workflows](https://close.com/workflows) | A sales-focused CRM, communication channels, pipeline and automation are relevant to small-team buyers. |
| Pipedrive | [Email/communications](https://www.pipedrive.com/en/products/sales/email-and-communications), [workflow automation](https://www.pipedrive.com/en/features/workflow-automation) | Sales CRM, communication context and event-driven automation are distinct capabilities. |

## Current taxonomy: 44 outer topics

The authoritative inventory is [mosaic-features.json](mosaic-features.json). Each record contains a stable slug, display label, unique Lucide icon and useful existing destination. The generated tiles carry their intended `/features/<slug>` metadata without linking users to nonexistent pages.

- **Four main stories:** multichannel flows, conversation intelligence, deal intelligence, virtual Sales Floors.
- **Sales foundation:** sales CRM, contacts, lead management, pipeline management and daily sales workspace. CRM is the platform/records story; contacts and leads cover their own record/lifecycle workflows; pipeline management covers stage progression rather than AI deal guidance.
- **Research and fit:** lead research and lead scoring. Account scoring, prioritization and ICP inputs belong within these stories rather than becoming aliases.
- **Outreach and optimization:** sales email, personalized outreach, video email, SMS, power dialing, parallel dialing, email tracking, templates, A/B testing, deliverability and flow optimization. Each has a different user task; no generic “calling” tile duplicates the two dialing modes.
- **Conversations and team development:** bot-free AI notetaker, sales coaching, AI roleplay, playbooks and gamification. Recording/transcription support capture; analysis belongs to conversation intelligence; real-call coaching and simulated practice remain distinct.
- **Coordination and management:** scheduling, lead routing, sales automation, CRM integrations, forecasting, analytics, mutual action plans and document tracking. Document engagement does not imply e-signature capability.

## Consolidated details

| Removed standalone labels | Parent story |
| --- | --- |
| Google Calendar, Microsoft Calendar | Meeting scheduling |
| Gmail, Outlook | Sales email / integrations |
| Call outcomes, field updates, task creation, approvals | Sales automation / workspace |
| Flow enrollment, multichannel outreach | Flows |
| Account scoring, lead prioritization, ICP guidance | Lead scoring |
| Music while dialing | Power dialer / team activity |
| Team rooms, rep status, live listening | Sales Floors |
| Leaderboards, win celebrations | Gamification |
| Meeting notes, recordings, transcripts | AI notetaker / conversation intelligence |
| Deal stages, individual risk flags | Pipeline management / deal intelligence |

All 44 original outer cells remain populated. Its mobile composition still shows a central crop, not an exhaustive feature directory; designing a new mobile navigation/directory is outside this section-content change.

## Rebuild and verification

```text
node scripts/update-homepage-v3-mosaic.mjs
node scripts/inspect-homepage-v3-mosaic.mjs
```

The full homepage builder imports the same catalog/transform so later rebuilding v3 cannot restore the old tile list. The focused updater replaces only the exact mosaic HTML; its inspection verifies unchanged bytes outside that section and unchanged protected-page hashes. No Next production build is needed.

At 1440px, 768px and 390px: 44 outer topics, 44 distinct icon names **and SVG shapes**, no missing icons, no runtime/asset failures or document overflow, and valid current destinations. Captures were inspected against the existing mosaic. The founder accepted the focused restoration; this is not full homepage approval. Evidence: `.component-lab-cache/homepage-v3/mosaic/`.

Dedicated feature pages remain future work. Until a page exists, a tile links to its relevant existing product section, or to the existing lead-research feature page. Shared section destinations do not imply complete feature-specific proof; the screenshot launch gates remain in place.
