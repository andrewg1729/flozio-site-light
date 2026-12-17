# Flozio homepage: complete planning and founder context

Recorded December 16, 2026. Read this with [HOMEPAGE_DESIGN_MAP.md](HOMEPAGE_DESIGN_MAP.md) before homepage work. This is the durable record of the plan, product questions, founder answers, implementation constraints and subsequent corrections from this conversation. It is not a claim that the whole page has received design approval.

## 1. Current decisions — these override earlier discussion

- **Only ongoing homepage direction:** `/v3`, served by `app/v3/route.ts` from `public/v3/index.html`. The saved `/` reference remains intact. No root promotion or hosting deployment has been requested. Earlier homepage experiments and their instructions have been removed at the founder's request; do not reconstruct them.
- **Buyer hypothesis approved by the founder:** founders and sales managers leading approximately 2–20 B2B sales reps. Both inbound and outbound; emphasize multistep, multichannel outreach, not calling alone.
- **Product:** a complete end-to-end sales platform. Flozio can serve as the sales CRM and is primarily where reps do their sales work. Its differentiating emphasis is action, motivation and less busywork, supported by conversation/deal intelligence.
- **Terminology:** sequences are **flows**.
- **Conversion:** **Book a demo** → https://calendly.com/andrew-outsales/website-follow-up. Contact: andrew@getflozio.com. A VSL may come later and is not a dependency.
- **Availability:** the founder says the core product is polished and available. Gmail/Outlook and Google/Microsoft scheduling availability are confirmed. External CRM connectors/sync are a **before-launch dependency**, not something verified available now. Do not invent connector names, sync details or claims of tested parity.
- **Meeting capture:** bot-free, similar in approach to Granola. No particular internal capture mechanism or universal platform coverage was specified.
- **AI controls:** user/admin can choose automatic execution, approval required, or off. New teams supply ICP information until they have useful deal history.
- **No contact-discovery database. No e-signatures. No buying-signal/intent monitoring.** Do not confuse signals from an existing deal/conversation with an external intent-data product.
- **Sales Floors:** shared audio/video rooms, live rep status, live call listening, and live activity/leaderboards/celebrations are confirmed. Do not claim whisper coaching, joining prospect calls, room chat or private coaching rooms.
- **Evidence:** no customers yet; no customer proof, logos, testimonials, awards, statistics or outcome guarantees may be invented. Real product screenshots can be supplied. Clearly labeled third-party screenshots are authorized private-preview placeholders. Never invent Flozio mockups or imply a library example is the real interface.
- **Design authority:** ClickUp is the main concrete layout/styling reference. Other established SaaS sites challenge quality and supply specific missing patterns. Library visuals must use complete actual published implementations. No independently invented layouts, compositions, palettes, diagrams, decorative wrappers or lookalikes.
- **Critical review:** inspect actual desktop/mobile output against the actual references, both section-by-section and as a whole page. Source eligibility, provenance, runtime checks and founder approval are separate judgments.
- **Latest mosaic decision, explicitly accepted with “perfect”:** restore the original mosaic appearance and its original **Projects / Docs / Brain / Chat** center tiles for now. Only outer icons and words change. **Maximum two visible words per cell.** Preserve original cells, positions, wrappers, native buttons, nested paragraph labels, gray treatment, spacing, surfaces and responsive behavior. No custom empty-cell/perimeter arrangement or mosaic styling overrides. Keep every outer icon distinct. This is acceptance of that focused correction, not the entire homepage.
- **Current mosaic:** 44 original outer cells, 44 distinct icons; exact center markup restored. The catalog is [mosaic-features.json](component-previews/homepage-v3/mosaic-features.json). Intended feature-page metadata does not mean those routes already exist; creating all feature pages is separate work.

## 2. Complete homepage implementation plan, with later corrections applied

### Purpose

Build a product-led homepage for the approved small-team audience. Establish breadth (a complete inbound/outbound platform), execution (ready daily work, multichannel flows, less searching/preparing/documenting), and motivation (Sales Floors, leaderboards, power dialing and music). This should establish a durable website system, while copy, screenshots and proof evolve with real customer learning.

### Section blueprint and exact references

| Section | Reference | Flozio story / evidence |
| --- | --- | --- |
| Navigation and hero | Existing primary navigation and `HomeHeroLongTitle` | State the category and practical benefit. Primary Book a demo; secondary Explore the platform. Preserve actual typography, colors, controls, spacing and hierarchy. |
| Immediate product overview | Actual rendered `HomeHeroTabs0226` desktop picker and separately authored mobile hero/capability grid | Show daily tasks, flows/email, calling, conversations, deals and Sales Floors using authentic product captures. The initial plan called this `OverviewHeroTabs0226`; the actual current rendered module is `HomeHeroTabs0226`. |
| Daily sales work | `CuHomeVideoSection4on` | Ready task queue, guided execution, automatic notes and updates. Preserve broad media emphasis. No unsupported statistic or play button without a real recording. |
| Capability mosaic | `CuWallOfFeatures` | Show substantive page-worthy capabilities. The initial plan proposed replacing the four center stories; the latest founder correction overrides that: retain the original four center tiles unchanged and change only outer icons/words, at most two words per label. |
| Intelligence and control | `HomeBrain2Section` | Prioritization using ICP/deal history, conversation context, deal risk and configurable automation. Preserve the source black panel and native hierarchy; remove model-picker, unlimited-AI, personality, download and other unsupported claims. |
| Team motivation | Actual ClickUp sales-page responsive two-column section | Show shared rooms, status, listening and team activity; explain power dialing and pause-on-answer music. The original plan used the homepage teams module, but source inspection found desktop-only visibility and a 408px minimum width. Use the actual responsive sales-page module, not an invented mobile stack. |
| Inbound and records | Another actual responsive sales-page product row | Routing, scheduling, automatic enrollment, tasks, follow-up and configured updates. Distinguish automatic, approval-required and off. Keep CRM sync qualified until verified for launch. |
| Closing and footer | `Lp4AiCta` plus native footer groups/legal strip | Consistent demo invitation, Flozio identity and useful destinations. Remove unsupported signup offers, proof, comparisons, certifications and dead legal links. |

Remove the rejected learning-loop insert and public section-preview machinery. Remove reference-company testimonials, logos, adoption numbers, ROI figures, awards, certifications, superhero/agent spectacle and irrelevant product claims. Do not replace missing customer proof with fictional proof or decoration. The four center mosaic tiles are the explicit temporary exception requested later by the founder.

### Visuals and asset collection

Authentic Flozio screenshots should carry the main product evidence in existing reference media slots. No guessed dashboards, app screens, diagrams or new layered screenshot compositions.

Use complete published supporting examples:

- [Kokonut Synced Transcript](https://kokonutui.com/docs/media/synced-transcript): preserve title/speaker segments, playback, word seeking, speed and follow-along behavior. A fictional conversation is clearly labeled; simulated playback is not proof of meeting capture or live transcription.
- [UAI Approval Queue published compact preview](https://uaiblocks.dev/components/approval-queue): preserve published cards, grouping, controls, spacing and behavior; change supplied example content. Approve/reject affects local fixture state only. Neither supporting example becomes the dominant hero.

Collect real captures of: daily queue, task execution, multichannel flow/email, video email, power dialer/music controls, Sales Floor/status/activity, bot-free conversation review/notes, a concrete deal risk, suggested updates/approval controls, and inbound routing/scheduling. Use anonymized demonstration data. Avoid consecutive large sections repeating the same capture. Replace every third-party placeholder before publication. [Detailed screenshot brief](component-previews/homepage-v3/SCREENSHOT_BRIEF.md).

### Implementation and review sequence

1. Isolate `/v3`; preserve the saved root reference and feature pages. No root rewrite, global-style or root dependency changes to solve a section problem. No product backend/API work belongs to this homepage task.
2. Extract actual reference markup/styles and implement explicit navigation/tabs. Do not load vendor application hydration that can restore ClickUp copy or remove Flozio content.
3. Review hero/overview first: category, platform breadth, product emphasis and mobile behavior.
4. Implement body sections one at a time. Compare each with its source and its neighbors. Independent reviewers critique product messaging and visual fidelity.
5. Review the whole page for rhythm, density, repetition, clarity and conversion. Reject tiny unreadable visuals, oversized empty wrappers, generic promises, duplicate introductions, invented compositions, unsupported claims and public component-review controls. A numerical score or passing build cannot override a blocking defect.
6. Keep the product brief, page register, source records, asset requirements and actual review status current. Do not silently describe work as founder-approved.

### Test and launch criteria

- Inspect 1440px desktop, 768px tablet and 390px mobile, with keyboard and reduced motion.
- Category, buyer, daily workflow and demo action must be clear; mobile must communicate the core product story.
- Check navigation, tabs, section/demo links, transcript controls, example decisions and mobile/footer behavior.
- Check HTTP/assets, no runtime errors, no horizontal document/frame overflow, one visible semantic H1, loaded fonts and no broken anchors/images.
- Compare with exact references and library sources. Original source names in CSS are not claims about Flozio. Third-party UI/illustrative samples must be labeled.
- Founder design acceptance, technical checks and independent visual review remain separate statuses.
- Before launch: approved Flozio captures replace placeholders; actual CRM connectors/sync claims are verified; founder accepts the complete page. Do not imply contact sourcing, guarantees, customer proof or unconfirmed integrations.
- Promote the approved page to `/` only when explicitly requested and after review, retaining a rollback copy. No deployment or root promotion has happened in this conversation.

## 3. Every product/planning question and founder answer

Answers below preserve the founder's wording, including informal spelling. Later clarifications are recorded beside earlier answers rather than erased. The current decisions in section 1 resolve any conflicts.

### Q1 — Initial audience

**Question:** Who should homepage v3 win over first? Give the buyer, the everyday users, typical sales-team size, and whether the initial focus is outbound, inbound, or both. If you have not chosen, say so.

**Answer:** “My ICP is small sales teams. WE have different features for both inbound and outbound.”

### Q2 — Buying trigger and workday

**Question:** What triggers someone to buy Flozio? Describe the frustrating situation they are in today, what tools they currently use, and what you want their workday to look like with Flozio.

**Answer:** “The value proposition is very similar to Outreach or Gong, or Salesloft. However, our focus is on activity. We want reps to want to do sales. We have tons of features that help gamify the sales process while minimizing busy work.”

### Q3 — CRM and stack position

**Question:** Where does Flozio sit in the stack? Does it replace the CRM as well as engagement and conversation tools, or work alongside an existing CRM? Name the tools it should replace and those it should connect to.

**Answer:** “It can replace the CRM but mostly it replaces wherever reps spend their time. It has all the conversation intelligence of Gong and all the deal intelligence of Outreach and all of that. Literally every feature that they have, we have as well. Some people may use it as a replacement but it is for sales not for other CRM users.”

**Interpretation constraint:** this establishes sales-focused CRM positioning and broad ambition, not permission to claim every unspecified competitor subfeature. Later explicit exclusions override the broad parity statement.

### Q4 — Differentiation and competitor research

**Question:** What are the three strongest reasons to choose Flozio over Outreach, Gong, Salesloft, or HubSpot? Please be specific about the product behavior behind each reason.

**Answer:** “Like I mentioned a couple questions ago, the biggst reason is that we are built for action. Do lots of research on the biggest problems with those companies. Check Reddit, G2, all of the places online people might say bad things. What do actual sales reps not like about them? We want those to be our main selling point.”

### Q5 — Available versus planned capabilities

**Question:** What is available today versus in development versus longer-term vision? Please cover prospect data/research, email/sequences, dialing, meeting recording, conversation intelligence/coaching, pipeline/deal guidance, CRM, and anything important I missed.

**Answer:** “Yes, we have all of those in place today. As well as video emails, music playing while you dial, we have literally every single feature they have in place for us.”

**Later clarification:** prospect research does not include an Apollo-style contact database. External CRM sync is planned before launch, not currently integrated.

### Q6 — Concrete end-to-end AI workflow

**Question:** Walk me through one compelling Flozio workflow, from finding an account to closing a deal. Where does AI act automatically, where does it recommend, and where must the rep approve? A concrete fictional example is fine.

**Answer:**

> How do other AI powered sales tools handle this? Honestly, we do not have a super strong idea yet. At least for the top of the funnel. We do not have contact data like Apollo so that is one thing we do not offer. Here is my vision:
>
> You import a list of accounts or leads, our AI scores them based on your past closed deals on how likely they are to close. Then, it recommends a sequence to enroll them in. We call sequences flows. For lower fit ones, maybe it is just a 3 sstep email sequence. For perfect fit accounts, we engage with them on multiple fronts, emails, phone calls, linkedin connects, messages, interactions, video emails, etc. Then, our AI deal intelligence tells us when there are hiccups in the deal. Look at the other companies for examples of this. This keeps the deal moving and on track. Then, when you finally do have a meeting with them, we have conversation intelligence to help with this. Then, we use the data from all of those touchpoints to optimize the next one. Add a step, remove, edit copy of a touchpoint, etc.

**Later clarification:** the connected scoring/recommendation/optimization capability exists; the uncertain top-of-funnel piece was finding new contact data. No precise LinkedIn execution method was subsequently confirmed.

### Q7 — Primary conversion

**Question:** What should the main homepage action be, and what should actually happen after the click? The existing notes say 'Request a product walkthrough' emailing Andrew; is that still right? Should there also be a secondary action such as a product tour?

**Answer:** “We want them to book a demo with us. Maybe we will make a VSL soon but for now we can push for that.”

### Q8 — Screenshots and evidence

**Question:** What genuine product screenshots, recordings, customer feedback, pilot results, or other evidence can the homepage use? If none is ready, we will plan around clearly labeled library-based examples and omit unsupported proof.

**Answer:** “I can provide whatever screenshots you need. The product is polished and ready to use. You can use placeholder screenshots from other software until I provide them but do not design your own mockups of what you think my software looks like.”

### Q9 — Reference authority

**Question:** For the visual direction, which rule should v3 follow? Either choice preserves your ban on original layouts and visuals; ClickUp remains the shared styling baseline.

**Choices:** (1) ClickUp as the main page structure; other SaaS sites challenge quality/fill specific gaps. (2) Section patterns across several SaaS sites with the ClickUp styling baseline.

**Selected answer:** “Use ClickUp as the main page structure; use other SaaS sites to challenge quality and fill specific gaps (recommended).”

### Q10 — Actual motivation mechanics

**Question:** What gamification features exist in Flozio today? List the actual mechanics—for example competitions, goals, streaks, points, rewards, team challenges, celebrations, or something else—and describe what a rep sees and does. These examples are questions, not assumed features.

**Answer:** “Sales Floors, playing mustic while they dial and auto pausing on the other end picking up, leaderboards, power dialer so you only have to click start and it takes you to the next call instead of having to press the call button on each one, if there are any other ideas you can think of, we can add features relatively easily if I am missing an awesome idea.”

**Constraint:** the suggested examples in the question are not confirmed features. No new feature was required to make the homepage compelling.

### Q11 — Busywork removed

**Question:** Which three busywork tasks does Flozio remove most convincingly? For each, describe what the rep used to do manually and what Flozio now does for them. This will help us demonstrate the benefit rather than just say 'less busywork.'

**Answer:** “Like updating the CRM, taking notes during meetings or phone calls, and having all your tasks for the day ready when you log in. No searching the software. Just press one button and complete your tasks for the day.”

### Q12 — Motivation emphasis

**Question:** How prominent should motivation and gamification be in the homepage story?

**Choices:** complete platform first with a major motivation section; motivation first then platform depth; equal emphasis from the hero.

**Selected answer:** “Lead with a complete sales platform; make rep motivation a major differentiating section (recommended).”

### Q13 — Connected AI availability

**Question:** You confirmed the core features are live, but described the connected AI workflow as your vision. Which of these can a customer actually use today: scoring imported leads from past wins/losses, recommending a flow, changing channel mix by fit, detecting deal risks, and suggesting or applying flow improvements? For anything not settled, say 'still defining.'

**Answer:** “We have that. I was saying more so for the top of funnel. WE do not have anything like Apollo where the users can \"find\" new leads or prospects.”

### Q14 — Inbound workflow

**Question:** What does Flozio do specifically for inbound teams today? Describe the path from a new inquiry to a rep responding and booking a meeting, including any routing, prioritization, or follow-up automation that exists.

**Answer:** “We hve smart lead routing, meeting book links (similar to calendly), automatic flow enrolment and task creation, automated follow ups, etc.”

### Q15 — First buyer and team size

**Question:** Who usually signs off on buying Flozio: a founder, sales manager/head of sales, or someone else? Approximately how many reps are on your ideal first customer's team, and do you have a starting industry or sales model in mind?

**Answer:** “I honestly have not sold any customers yet. So I am not sure but I think it will be easier to get my first 100 customers through smaller teams than giant ones. Correct?”

**Assistant response, not a validated customer fact:** small teams are a sensible initial hypothesis, especially when the founder can reach the buyer and help adoption directly; smaller does not guarantee easier. The founder subsequently approved the 2–20 B2B-rep audience.

### Q16 — Integrations

**Question:** Which connections are live today—especially Salesforce/HubSpot, Gmail/Outlook, calendars, meeting platforms, and LinkedIn? For LinkedIn, does Flozio remind the rep to act, support actions through an extension, or execute them automatically?

**Answer:** “I do not have any integrations in place yet. I have been very focused on making the software but we can get the integrations in place relatively easily. Correct? We already have the Gmail/Outlook integrations but that is it.”

**Assistant response, not a product audit:** integrations are feasible, but reliable sync includes field mapping, identity/duplicates, permissions, conflicting changes and failures. Do not equate a basic connection with production-ready synchronization. Later answers confirm calendar availability and make external CRM sync a launch dependency. LinkedIn's exact execution method remains unspecified.

### Q17 — Booking destination and proof

**Question:** What should 'Book a demo' open: an existing scheduling link, a form followed by scheduling, or email until scheduling is ready? Provide the existing destination if there is one. Also, is there genuine customer/pilot proof we can use, or should v3 initially rely on the product itself?

**Answer:**

> v3 should initially rely on the product itself. You can have this booking link for now until I get ours ready to go.
>
> https://calendly.com/andrew-outsales/website-follow-up

### Q18 — What a Sales Floor contains

**Original question:** What exactly is a Sales Floor in Flozio today? Describe what reps see, how they join and interact, and whether it includes live presence, voice/video, shared calling sessions, manager coaching, or other behavior.

**Visible repeat:** What exactly is a Sales Floor in Flozio? What do reps see and do? Does it include live presence, voice/video, shared calling sessions, or manager coaching?

**First answer:** “Look up sales floor or virtual sales floor and look at other SaaS companies. We have all the standard features. Once you do research, you can ask me if we have the features broken down but I do not want to take the time to list it out.”

**Research confirmation question:** Research found these capabilities across Orum, Nooks, Trellus and CallCloud: A shared audio/video rooms; B live rep states (dialing/on a call/available); C live call listening; D private manager whisper coaching; E manager joining a prospect call; F room chat/coaching messages; G live activity/leaderboards/win celebrations; H private rooms for coaching. Which letters are NOT available in Flozio today? Reply 'all available' if all eight are present; 'unsure' is fine. These are a checklist across products, not a claim that every competitor offers every item.

**Later answer:** “We have A, B, C, and G. Any other questions?”

**Current interpretation:** only A/B/C/G are confirmed; do not infer D/E/F/H from “standard features.” Music pause, power dialing and leaderboards are separately confirmed.

### Q19 — Automatic updates

**Original question:** To make 'automatic CRM updates' precise: which records or fields does Flozio update automatically, and are these updates currently inside Flozio? Can reps inspect or approve the changes?

**Visible repeat:** What does Flozio update automatically? Which CRM records or fields change? Are those updates inside Flozio, and can reps inspect or approve them?

**Answer:**

> We can update whatever the user sets. We can update Flozio fields but then also update synced CRM fields. Yes, reps can inspect or approve them. Similar to Claude code auto mode, reps can set it to auto or approve with my permission. Like if someone books a demo meeting with you, their contact or deal should update to the demo booked stage. Right? Those autmoated things should work. Or call outcomes, if it is a call that is picked up, it should auto set the outcome to answered.

**Follow-up question:** Earlier you said only Gmail/Outlook integrations exist, but you now mention synced external CRM fields. Is Salesforce/HubSpot sync working for customers today, or is the automation engine ready with external CRM connectors still to be built? I will describe automatic updates inside Flozio either way.

**Later answer:** “External CRM sync is not yet in place but we will have it in place before launch so include it in the website.”

**Current interpretation:** configured native updates and approval controls are available. External sync belongs to launch content with a verification gate. No named CRM connector was confirmed. An answered connection is not necessarily a successful sales conversation.

### Q20 — Meeting capture and scheduling

**Original question:** How are meetings recorded and analyzed today? Does Flozio provide the meeting room, join external meetings as a bot, or accept uploaded recordings? How do booking links handle availability and calendar events with the current integrations?

**Visible repeat:** How do meeting recording and scheduling work today? Does Flozio provide meeting rooms, send a bot into external meetings, or analyze uploaded recordings? How do booking links check availability and create calendar events?

The question was included in the founder's first written response without an answer, so it was asked again: How does Flozio capture meetings—bot, native meeting room, uploaded recordings, or another method? Do booking links currently check Google/Microsoft calendar availability and create events?

**Final answer:** “We do no bot method similar to Granola. Yes, booking links currently check Microsoft/Google calendar availability.”

**Current interpretation:** bot-free capture and calendar availability are confirmed. The answer does not specify an implementation mechanism or separately confirm every calendar-event-creation detail.

### Q21 — AI execution controls and sparse history

**Original question:** When AI recommends a flow or improves its steps/copy, does the rep or manager approve before enrollment, sending, and changes to active flows—or can teams configure automatic execution? Also, when a team has little deal history, what does initial prioritization use?

**Visible repeat:** How much control do users have over AI actions? Who approves flow enrollment, outgoing messages, and changes to existing flows? Can teams enable automatic execution? What does lead scoring use when a new customer has little deal history?

**Answer:** “Like I mentioned, the users or admins can set controls. You can have it auto change, ask for approval, or turn it off. For teams with little deal history, the AI learns about your ICP that the users tell it and does it based on that.”

### Q22 — Initial buyer hypothesis

**Original question:** For the first version of the messaging, may we use this provisional buyer assumption? It shapes examples and emphasis, not a claim about existing customers.

**Recommended choice:** founder or sales manager leading roughly 2–20 B2B reps; serves inbound and outbound, with calling shown prominently. Other choices were to stay broad or specify another profile.

**Visible repeat:** Can we use this initial buyer hypothesis? A founder or sales manager leading roughly 2–20 B2B sales reps, handling inbound and outbound, with calling prominently featured. Or would you prefer a different initial audience?

**Answer:** “Yes that is a good audience. Use that. Calling is not required. We have plenty of email features as well. But it works best for multi step and multi channel outreach.”

### Additional feature-page checklist

**Question:** Competitor research surfaced these substantial feature-page candidates that we have not specifically confirmed for Flozio: A sales forecasting; B sales analytics/reporting; C playbooks/battlecards; D AI roleplay/practice; E parallel dialing; F SMS outreach; G email tracking/templates; H A/B testing; I email deliverability tools; J mutual action plans; K document tracking/e-signatures; L buying-signal/intent monitoring. Which letters does Flozio support today or definitely at launch? Reply with the letters; I’ll leave the rest out rather than infer them from competitors.

**Answer:** “Yes, we have all of those. Not E signatures or buying-signal, The rest we have.”

**Resolved feature boundary:** include A–J, document tracking from K; exclude e-signatures from K and intent/buying-signal monitoring from L. This is confirmation of categories, not every implementation detail or usage limit.

## 4. Founder's initial direction and rejected example

The initial request was repeated, with the second version supplying the rejected section. Repetition did not authorize a different design direction. The substantive direction was:

> We need to make an actual plan on how to make the homepage actually amazing and based on Flozio. Ask me any questions you need about Flozio. It is a full end to end all in one sales platform. Similar to Outreach, Gong, Salesloft, Hubspot Sales Hub, etc. The current homepage still has all of the ClickUp stuff. Some stuff, like the grid, we can keep and repurpose for us since it shows all our amazing features in a cool way but we need the entire site to be high quality, not look like AI slop and follow the design principles of these multi-billion dollar SaaS companies. We have a design library of over 10,000 amazing professional components. WE now need to use those to actually make the website incredible and for us. How do we plan out building out homepage v3? ASk me lots of questions. Never design anything yourself. We take the patterns from existing billion dollar SaaS companies and take the visuals from our integration library. That is the direction. I need you to follow those rules. Now, how do we make an incredible website. This is the website that will be ours from now until we go public as a billion dollar company. We are not hiring marketing directors, ops, web designers, anything. You are making our website incredible. At each step, we need to compare it to the existing homepage and other billion dollar SaaS companies. Does it fit in? Too often, the AI is not critical thinking and stops at mediocre. We need hyper critical agents that critique every single thing. Again, every section needs to be worthy of a billion dollar SaaS company. No AI designs. Layouts, sections from existing billion dollar websites. Visuals from our library. There is one section the AI already made and our critical thinking AI agent reviewing each decision should see this and realize it is out of place. The rest of the site is gorgeous. This is not. It is AI slop. Everything about it sticks out like a sore thumb. The visual is from our library but the execution of everything is awful. Again, look at every single component, layout, aspect of the billion-dollar SaaS websites and apply those here. You have no creative freedom to design what you want. You have to imitate the billion dollar companies. If you cannot find a few visuals for our site that elevates it to that level out of over 10,000 then I will be shocked. Now, be hyper critical, ask lots of questions, and lets formulate a perfect plan.

Rejected example supplied by the founder:

> **THE FLOZIO LEARNING LOOP**
>
> Every deal sharpens what comes next.
>
> Wins, losses, replies, and calls help Flozio learn who to prioritize, what to say, and where a deal needs attention.
>
> Section preview1. Evidence into action2. The learning loop3. Conversation context4. Evidence in reach5. Explore the sales work
>
> Turn sales experience into your next move.
>
> Flozio is being built to connect what your team learns from deals, conversations, and research with the work a rep does next.
>
> Flozio
>
> Deal outcomes · conversations · research → Flozio → prospect focus · outreach · follow-up
>
> Illustrative product vision · Not a product screenshot
>
> Talk to us about Flozio

Critique findings retained as lessons: consecutive abstract introductions, public review controls, a bespoke wrapper unrelated to the reference and a generic inputs→logo→outputs visual did not explain a concrete salesperson's job. A library visual alone did not make the section good.

## 5. Subsequent requests, corrections and acceptance

1. The founder asked to see the five follow-up questions again because the question tool was not visible. They were repeated in ordinary chat; the Q18–22 record above includes that wording and the actual answers. Do not assume tool acceptance means the user saw a question or approved a choice.
2. After the complete plan, the founder said: **“Please implement the plan.”** Implementation was authorized for the isolated preview, not public deployment/root replacement.
3. The founder pasted missing-resource HTTP 500 errors, including Next's development hot-reloader stack and `_error.js` / `_ssgManifest.js`. The cause was a missing `./948.js` generated chunk after the assistant ran a production build concurrently with development. The generated cache was moved aside and Next's native watcher restarted; pages returned 200. This was a technical recovery, not a design change.
4. Mosaic feature/icon feedback, verbatim:

> You use the same icons for a lot of the features in the mosaic. No two should be the same. Also, we have a lot more features than just this. Any feature worth having its own page should be on here. And some of these do not deserve its own page. Like why would we have one for google calendar and microsoft calendar. Look at all our competotors and see the features actually worth ahving a whole page just for that.

5. Research covered actual product/feature structures across Outreach, Gong, Salesloft, HubSpot, Nooks, Orum, Apollo, Close and Pipedrive. Separate page-worthy jobs from providers and tiny events. The additional feature checklist was answered as recorded above.
6. The first correction still changed cell markup/treatment and introduced a blank/perimeter arrangement. The founder rejected that, verbatim:

> You completely changed the look from the original. Also, the 4 in the center, keep the same as the original for now. Go back to the style of the original. You should just be changing icons and words. That is it. Max 2 words per cell.

7. The original grid, source cell wrappers/buttons/paragraph labels/gray treatment and exact four center tiles were restored. All 44 outer cells were retained with distinct icon inputs and labels of at most two words. Three mosaic CSS overrides were removed. Native computed cell styles were compared directly against the reference at desktop/tablet/mobile; center markup was compared verbatim.
8. The founder accepted that focused correction: **“perfect.”** They then requested this complete context record and deletion of the earlier homepage implementation/instructions so future sessions follow one direction. This does not imply every page or the whole current homepage is approved.

## 6. Research conclusions and source records

- Competitor/user research is qualitative, not prevalence research. Individual complaints included cumbersome navigation, manual updates, fragmented context, difficult reporting, cost/credit friction and insights requiring interpretation. Reviews also praised the competitors. Do not turn complaints into unsupported claims that Flozio is faster, more reliable or cheaper.
- Competitors already describe AI prioritization and signal-to-action workflows. “Intelligence into action” is not automatically unique. Demonstrate Flozio's particular daily workflow, small-team fit and motivation features.
- The real polished Flozio product is stronger evidence than a generic integration hub, orbit, app shell, decorative film or tiny widget. Complete library examples remain useful for specific supporting explanations.
- Source review is eligibility, not evidence of rendered fit or founder approval. Preserve native geometry, styling and behavior; choose another complete source if it cannot fit faithfully.
- [Mosaic research and primary sources](component-previews/homepage-v3/MOSAIC_RESEARCH.md); [current catalog](component-previews/homepage-v3/mosaic-features.json); [implementation record](component-previews/homepage-v3/README.md); [source-first review process](COMPONENT_REVIEW_PROCESS.md).

## 7. Technical state, remaining work and continuation

- Current route and build: `node scripts/build-homepage-v3-examples.mjs`, then `node scripts/build-homepage-v3.mjs` with the local reference server running. Focused mosaic: `node scripts/update-homepage-v3-mosaic.mjs`.
- Checks: `node scripts/inspect-homepage-v3.mjs`; focused source-fidelity check `node scripts/inspect-homepage-v3-mosaic.mjs`. The latter checks unique icon geometry, two-word labels, exact original center markup and native cell styles against `/` at 1440/768/390, plus unchanged non-mosaic HTML and protected files.
- Do **not** run `next build` against a `.next` directory in use by the development server. Use a separate checkout/output or stop development and start with a fresh development cache afterward. Example/static-page builders do not write `.next`.
- The production application compiled, but repository-wide checking stopped at an existing unresolved `#pipeline` import in `component-previews/flozio-section/entry.tsx`. Existing `app/ditto.css` also emitted Autoprefixer warnings. Neither was evidence of a v3 rendering failure. Do not silently change unrelated code/configuration to hide failures.
- Root baseline: `public/clickup-reference.html` served by the existing rewrite. It is the styling/layout reference; older React `app/sections` are not the rendered homepage. Do not change the root rewrite without explicit scope and review.
- Lead-research route remains `/features/lead-research`. Its assigned Remocn Agent Run split hero belongs there, not the homepage hero. Keep its feature story distinct. The full feature page is still under founder review.
- The lead-research page's required shell, hero, theme, navigation and dependency inputs have been moved into feature-owned paths. Homepage examples use an independent shared preview-dependency workspace. Do not reintroduce deleted homepage experiments as build dependencies.
- Actual Flozio captures, CRM-sync verification and complete founder visual acceptance are still outstanding. Current placeholder permission does not authorize public marketing with third-party screens.
- When continuing, start with the exact section requested, the actual current reference, and the current decisions at the top of this file. Do not reset to earlier proposals, invent a new visual direction, or interpret successful tests as design approval.

## 8. Current feature labels and intended pages

The following list is generated from the current catalog and is authoritative for outer-cell copy/icon inputs. Each is at most two visible words. Center tiles remain the four original reference tiles. Some outer topics are detailed views within confirmed parent capabilities; do not add unconfirmed metrics, infrastructure or implementation claims when writing their future pages.

| Cell label | Feature-page topic | Unique icon | Intended page |
| --- | --- | --- | --- |
| Flows | Multichannel flows | `Waypoints` | `/features/flows` |
| Conversation intelligence | Conversation intelligence | `AudioLines` | `/features/conversation-intelligence` |
| Deal intelligence | Deal intelligence | `ScanEye` | `/features/deal-intelligence` |
| Sales Floors | Virtual Sales Floors | `Presentation` | `/features/sales-floors` |
| Sales CRM | Sales CRM | `Database` | `/features/sales-crm` |
| Lead research | Lead research | `SearchCheck` | `/features/lead-research` |
| Lead scoring | Lead scoring | `Gauge` | `/features/lead-scoring` |
| Sales workspace | Sales workspace | `LayoutDashboard` | `/features/sales-workspace` |
| Sales email | Sales email | `Mail` | `/features/sales-email` |
| Power dialer | Power dialer | `PhoneCall` | `/features/power-dialer` |
| Parallel dialer | Parallel dialer | `Split` | `/features/parallel-dialer` |
| SMS outreach | SMS outreach | `MessageSquareText` | `/features/sms-outreach` |
| Forecasting | Forecasting | `ChartNoAxesCombined` | `/features/sales-forecasting` |
| Sales analytics | Sales analytics | `ChartPie` | `/features/sales-analytics` |
| Sales coaching | Sales coaching | `GraduationCap` | `/features/sales-coaching` |
| AI roleplay | AI roleplay | `Theater` | `/features/ai-roleplay` |
| Playbooks | Playbooks | `BookOpenCheck` | `/features/sales-playbooks` |
| AI notetaker | AI notetaker | `NotebookPen` | `/features/ai-notetaker` |
| Meeting scheduling | Meeting scheduling | `CalendarClock` | `/features/meeting-scheduling` |
| Lead routing | Lead routing | `Signpost` | `/features/lead-routing` |
| Sales automation | Sales automation | `Zap` | `/features/sales-automation` |
| Email tracking | Email tracking | `MailCheck` | `/features/email-tracking` |
| Email templates | Email templates | `LayoutTemplate` | `/features/email-templates` |
| A/B testing | A/B testing | `FlaskConical` | `/features/ab-testing` |
| Email deliverability | Email deliverability | `ShieldCheck` | `/features/email-deliverability` |
| Action plans | Mutual action plans | `ListChecks` | `/features/mutual-action-plans` |
| Document tracking | Document tracking | `FileSearch` | `/features/document-tracking` |
| Pipeline management | Pipeline management | `Kanban` | `/features/pipeline-management` |
| Contacts | Contact management | `ContactRound` | `/features/contact-management` |
| Leads | Lead management | `FolderKanban` | `/features/lead-management` |
| Personalized outreach | Personalized outreach | `WandSparkles` | `/features/personalized-outreach` |
| Video email | Video email | `Video` | `/features/video-email` |
| Gamification | Gamification | `Trophy` | `/features/sales-gamification` |
| Flow optimization | Flow optimization | `SlidersHorizontal` | `/features/flow-optimization` |
| CRM integrations | CRM integrations | `Unplug` | `/features/crm-integrations` |
| Call recording | Call recording | `AudioWaveform` | `/features/call-recording` |
| Transcription | Transcription | `Captions` | `/features/transcription` |
| Call analytics | Call analytics | `ChartColumnIncreasing` | `/features/call-analytics` |
| Email analytics | Email analytics | `ChartBarIncreasing` | `/features/email-analytics` |
| Flow analytics | Flow analytics | `ChartNetwork` | `/features/flow-analytics` |
| Battlecards | Battlecards | `Swords` | `/features/battlecards` |
| AI writing | AI writing | `Sparkles` | `/features/ai-writing` |
| Account management | Account management | `Building2` | `/features/account-management` |
| Activity tracking | Activity tracking | `Activity` | `/features/activity-tracking` |


## 9. Context consolidation and cleanup verification

The founder requested the entire plan and conversation context in the workspace and removal of superseded homepage files/instructions. This record preserves that history while the current-decisions section defines what to follow. `HOMEPAGE_DESIGN_MAP.md`, `AGENTS.md`, `BRAND.md`, `FLOZIO_PAGES.md` and current implementation notes now point to the same direction.

Removed the superseded homepage route, public assets, preview sources, build/preparation/inspection scripts and obsolete caches/captures. First migrated the still-needed lead-research hero, shell, theme, navigation and dependencies into feature-owned paths; current homepage examples use shared `site-preview-deps`. Third-party component library version names remain unrelated research, not homepage instructions.

After removal:

- Both current example and lead-research builders completed independently.
- Homepage checks passed at 1440/768/390: assets, runtime, overflow, navigation, tabs, footer, transcript and approval interactions. The inspector now decodes lazy inline icons and checks selected picture sources rather than unused reference fallback URLs.
- Focused mosaic checks passed at all three widths: 44 distinct icons, two-word maximum, exact original center markup, native reference styles, unchanged content outside the mosaic and protected root/configuration hashes.
- Lead-research desktop/mobile interaction checks passed. The migrated mobile capture was inspected; no new visual direction was introduced.
- `/`, `/v3`, and `/features/lead-research` return 200. The removed homepage route and its old stylesheet return 404.
- Authoritative documents have no broken local Markdown links. Root/configuration/global styling/dependency hashes match the protected baseline.

These checks do not resolve the existing product-screenshot, CRM-sync or founder design-acceptance gates. No root promotion or deployment was performed.
