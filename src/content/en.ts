import { contentManagementEn, contentManagementBg } from "./studies/contentManagement";
import { tiktokMarketingEn, tiktokMarketingBg } from "./studies/tiktokMarketing";
import { certificateLinks } from "./site";
import type { Dict } from "./types";

export const en: Dict = {
  langLabel: "EN",
  nav: {
    home: "Home",
    about: "About",
    caseStudies: "Case Studies",
    projects: "Projects",
    cv: "CV",
    contact: "Contact",
    certifications: "Certifications",
    menu: "Menu",
  },
  cta: {
    caseStudies: "View Digital Marketing Projects",
    work: "View My Work",
    cv: "Download CV",
    contact: "Get in Touch",
    letsWork: "Let's Work Together",
    viewFull: "View Full Case Study",
    next: "Next Case Study",
    viewAll: "View All Certifications",
    readCase: "Read case study",
    approach: "More about my approach →",
    projectsWork: "Explore projects & experiments →",
  },
  common: {
    projectType: "Project Type",
    projectStatus: "Project Status",
    role: "Role",
    tools: "Tools",
    takeaways: "Key Takeaways",
    overview: "Overview",
    email: "Email",
    linkedin: "LinkedIn",
  },
  home: {
    eyebrow: "Junior Digital Marketing & Analytics Specialist",
    headline: "Marketing strategy, backed by data.",
    supporting:
      "I build funnels, analyze behavior, and turn marketing problems into structured, measurable strategy. The case studies below show the thinking, not just the claims.",
    skillLine: ["Meta Ads", "GA4", "Google Ads", "Email Marketing", "SEO", "Content Strategy"],
    credibility: [
      "{projects} portfolio projects",
      "6 marketing disciplines",
      "SoftUni qualification in progress",
      "Marketing @ UNWE",
    ],
    shortAbout: {
      title: "I approach marketing as a system, not a set of tactics.",
      body: "Every project starts with a business question and ends with something measurable. Channels are different, the chain of reasoning is the same.",
      steps: [
        "Business Goal",
        "Research",
        "Insight",
        "Strategy",
        "Execution",
        "Measurement",
        "Improvement",
      ],
    },
    featured: { label: "Proof", title: "Selected Digital Marketing Projects" },
    expertise: {
      label: "Breadth",
      title: "Where I Work",
      items: [
        {
          title: "Paid Social",
          body: "Meta Ads funnels, audience segmentation, creative and offer testing.",
        },
        {
          title: "Analytics",
          body: "GA4 behavior analysis, Key Events, funnel diagnosis, channel quality.",
        },
        {
          title: "Paid Search",
          body: "Search, Demand Gen, Performance Max and YouTube as one funnel.",
        },
        {
          title: "Email / CRM",
          body: "Lead magnets, behavioral segmentation and automation in Brevo.",
        },
        {
          title: "SEO",
          body: "Semantic clusters, information architecture, prioritization and linkbuilding.",
        },
        {
          title: "Content",
          body: "Persona work, content pillars, calendars and content-to-lead tracking.",
        },
      ],
    },
    projects: { label: "Initiative", title: "What I'm Building" },
    clients: {
      label: "Current work",
      title: "Social Media & Content — 2 active clients + my personal brand",
      body: "I work with CSKA Armwrestling and the Bulgarian Armwrestling Federation on short-form video content, and I run my own personal brand. My earlier freelance strategy work for Digistart and Andvel is listed under Experience in my CV.",
      note: "",
      items: [
        {
          name: "CSKA Armwrestling",
          industry: "Sport · armwrestling club",
          scope: "Short-form video content strategy",
          period: "Dec 2026 – Present",
          url: "https://www.instagram.com/cska_armwrestling/",
        },
        {
          name: "Bulgarian Armwrestling Federation",
          industry: "Sport · national federation",
          scope: "Short-form video content strategy",
          period: "Dec 2026 – Present",
          url: "https://www.instagram.com/bulgarian_armwrestling/",
        },
        {
          name: "@_press.nedev_",
          industry: "",
          scope: "Content creation & social media for my own brand",
          period: "Present",
          tag: "Personal brand",
          url: "https://www.instagram.com/_press.nedev_/",
        },
      ],
    },
    learning: {
      label: "Momentum",
      title: "Always Learning",
      body: "A Marketing degree in progress at UNWE, a Digital Marketing Professional Program at SoftUni with its final qualification in progress, and a steady habit of applying each new tool to a real project rather than a checklist.",
      items: ["Google Analytics", "Google Ads", "SEO", "Email Marketing", "AI Automation"],
    },
    finalCta: {
      title: "Open to Opportunities",
      body: "Open to marketing roles, collaborations, and freelance projects — reach out and I'll get back to you.",
    },
  },
  about: {
    title: "About",
    intro: "How I think about marketing, and how the skills behind it were built.",
    whoTitle: "Who I Am",
    who: [
      "I'm Presiyan Nedev, a junior digital marketing & analytics specialist based in Sofia, working across paid media, analytics, SEO, email and content.",
      "I'm at an emerging stage of my career and building toward strategist-level work: enough range to see how channels connect, and enough discipline to separate what the data shows from what I assume.",
    ],
    thinkTitle: "How I Think About Marketing",
    thinkBody:
      "I don't start from tactics. I start from the business goal, look at the data that actually matters, name the problem, and only then decide what to build and how it will be measured. The same chain runs through every case study on this site — the GA4 analysis, the content marketing framework and the Meta funnel all follow it.",
    process: [
      "Business Goal",
      "Research",
      "Insight",
      "Strategy",
      "Execution",
      "Measurement",
      "Improvement",
    ],
    journeyTitle: "My Learning Journey",
    journey: [
      "The skills came from building things: a full-funnel Meta strategy for my own brand, a GA4 dataset analyzed end to end, a Google Ads architecture for a large home-improvement retailer, an SEO plan for a jewellery e-commerce site, and an email system designed in Brevo.",
      "Structured courses gave the vocabulary; the projects forced the judgment. AI tools sit inside that workflow — used to move faster through research and drafting, not to replace the thinking.",
    ],
    educationTitle: "Education & Practical Experience",
    education:
      "A Marketing degree in progress at UNWE runs alongside a Digital Marketing Professional Program at SoftUni with its final qualification in progress, while work in sales, finance administration and hospitality taught me the parts marketing rarely teaches: talking to customers, working under pressure, and being accurate with numbers.",
    educationLink: "Full background on CV",
    closing: "See the thinking above in practice.",
    photoAlt: "Presiyan Nedev, Junior Digital Marketing & Analytics Specialist",
  },
  caseStudiesPage: {
    title: "Digital Marketing",
    intro:
      "Six marketing problems, worked through from business goal to measurement. All are academic or concept work — no client results are claimed. Each page is a 60–90 second read; the full version is in the PDF.",
    note: "Strategy work, from business goal to measurement. Where figures appear, they are either real dataset values being analyzed or clearly labelled illustrative targets — never claimed results.",
    themes: { digital: "Digital Marketing & Growth", analytics: "Analytics & Data" },
    kinds: { academic: "Academic case study", concept: "Concept strategy" },
    scopeLabel: "Scope",
  },
  studies: [
    contentManagementEn,
    tiktokMarketingEn,
    {
      slug: "meta-facebook-marketing-strategy",
      num: "01",
      date: "Jul 2026",
      theme: "digital",
      kind: "concept",
      scope:
        "2 audience segments · 5-step path from offer to sales conversation · Lead Ads, Instant Forms, Messenger",
      title: "Meta / Facebook Marketing — PN Digital Services",
      subtitle:
        "A full-funnel Meta Ads and content strategy built to generate qualified leads from two very different business segments.",
      oneLiner: "A full-funnel Meta Ads strategy for two audiences with one positioning.",
      tags: ["Meta Ads", "Audience Research", "Funnel Design", "Lead Generation"],
      projectType: "Strategic Portfolio Case Study",
      projectStatus:
        "Strategy, campaign architecture and measurement framework fully developed; live performance figures are not claimed.",
      role: "Digital Marketing Specialist — Meta Ads & Content Strategy",
      tools: "Meta Ads Manager, Business Manager, Lead Ads, Instant Forms",
      pdf: "meta",
      sections: [
        {
          label: "The Challenge",
          title: "One brand, two economies",
          blocks: [
            {
              t: "p",
              text: "PN Digital Services speaks to two client segments whose problems have almost nothing in common. The strategic question was how one brand communicates with both without diluting its positioning.",
            },
            {
              t: "twoCol",
              cols: [
                {
                  title: "E-commerce businesses",
                  items: [
                    "Rising customer acquisition cost",
                    "Inefficient Meta Ads campaigns",
                    "Abandoned carts at checkout",
                    "Low repeat purchase rate",
                    "Dependence on a single acquisition channel",
                    "Desired outcome: more profitable sales",
                  ],
                },
                {
                  title: "Local service businesses",
                  items: [
                    "Empty slots in the schedule",
                    "Unstable flow of bookings",
                    "Weak local visibility",
                    "Heavy reliance on word-of-mouth",
                    "Too few returning customers",
                    "Desired outcome: more bookings, a full schedule",
                  ],
                },
              ],
            },
            {
              t: "callout",
              label: "Strategic insight",
              text: "One brand can serve different business segments through a single shared value proposition — measurable business growth — while adapting the specific problem, message, offer and customer journey to the economics of each audience.",
            },
          ],
        },
        {
          label: "My Approach",
          title: "Audiences defined as hypotheses, not facts",
          blocks: [
            {
              t: "p",
              text: "Both personas were derived from the business logic of each segment rather than from conducted customer research, and are labelled as strategic hypotheses used to direct content, offers and targeting.",
            },
            {
              t: "cards",
              items: [
                {
                  meta: "Audience 01",
                  title: "Small e-commerce brand owners",
                  body: "25–45, Bulgaria. Run their own store, invest in Meta Ads, track ROAS and CAC. Need more sales, better ROI and less dependence on one channel.",
                },
                {
                  meta: "Audience 02",
                  title: "Local appointment-based businesses",
                  body: "25–50, Bulgaria — salons, barber shops, beauty studios. Active on FB/IG, communicate via Messenger and DM. Need a fuller schedule and returning clients.",
                },
              ],
            },
          ],
        },
        {
          label: "Strategy & Execution",
          title: "From problem to conversion",
          blocks: [
            {
              t: "p",
              text: "Each path starts with a real business problem and ends at the same offer, then merges into one shared conversion system — the strategy doesn't stop at the ad click.",
            },
            {
              t: "flow",
              items: [
                { title: "Offer" },
                { title: "Landing page / Instant Form / Messenger" },
                { title: "Lead qualification" },
                { title: "Booked consultation" },
                { title: "Sales conversation" },
              ],
            },
            {
              t: "cards",
              items: [
                {
                  meta: "Ad Set 01",
                  title: "E-commerce",
                  body: "Problem-aware messaging about revenue leaking through inefficient ads, abandoned carts and missing retention, leading to a free marketing consultation.",
                },
                {
                  meta: "Ad Set 02",
                  title: "Local businesses",
                  body: "Messaging built around empty schedule slots and local reach, leading to the same consultation offer with a different entry point.",
                },
              ],
            },
            {
              t: "callout",
              label: "Budget disclosure",
              text: "The campaign was set up with a $20/day proposed testing budget. This is a testing framework, not a reported media spend or a claim that the budget was spent.",
            },
            {
              t: "p",
              text: "Content was organised into five pillars — Education, Problem Awareness, Authority, Social Proof and Conversion — each mapped to a funnel stage so every post has a job rather than a slot in a calendar.",
            },
          ],
        },
        {
          label: "Measurement Framework",
          title: "Qualified cost per lead as the primary KPI",
          blocks: [
            {
              t: "table",
              head: ["Funnel stage", "KPI"],
              rows: [
                ["Awareness", "Reach, CPM, Video Views"],
                ["Engagement", "Engagement Rate, Saves, Comments"],
                ["Traffic", "CTR, CPC, Landing Page Views"],
                ["Lead Generation", "CPL, Conversion Rate, Qualified Lead Rate"],
                ["Customer Acquisition", "Qualified CPL, CAC"],
                ["Revenue", "ROAS"],
                ["Retention", "Repeat Purchase Rate, Customer LTV"],
              ],
            },
            {
              t: "callout",
              label: "Definition",
              text: "Qualified Lead Rate = Qualified Leads ÷ Total Leads × 100. A cheap lead is not the same as a good lead — ROAS here is a KPI definition inside the framework, not an achieved number.",
            },
            {
              t: "keyValue",
              title: "Performance diagnostics",
              rows: [
                {
                  k: "High CTR + low conversion rate",
                  v: "Landing page, offer or lead form — review message match and conversion experience",
                },
                { k: "Low CTR", v: "Hook, creative or targeting — test new angles" },
                {
                  k: "Good CPL, weak lead quality",
                  v: "Improve qualification questions, targeting or offer",
                },
                {
                  k: "Falling CTR, rising CPA",
                  v: "Creative fatigue — introduce new creatives and angles",
                },
              ],
            },
          ],
        },
      ],
      takeaways: [
        "One brand, different buying motivations — pain point, message and offer adapt to the economics of each audience.",
        "Content has to do a job: every piece supports a specific stage of the journey.",
        "Lead volume alone isn't enough; qualified lead quality is the harder and more useful target.",
        "Optimization is part of the strategy, not what happens after it.",
      ],
      closing:
        "Launching the campaign isn't the finish line — performance is built through measurement, diagnosis, testing and iteration.",
    },
    {
      slug: "google-ads-praktiker",
      num: "02",
      date: "May 2026",
      theme: "digital",
      kind: "academic",
      scope:
        "4-stage funnel: YouTube → Demand Gen → Search + Performance Max → retention · 4 remarketing audiences · 3 PMax asset groups",
      title: "Google Ads — Praktiker.bg",
      subtitle:
        "A full-funnel Google Ads strategy developed for Praktiker.bg's home-improvement and garden categories.",
      oneLiner: "A full-funnel Google Ads architecture, from YouTube reach to Performance Max.",
      tags: ["Google Ads", "Performance Max", "Demand Gen", "YouTube"],
      projectType: "SoftUni Academic Project",
      projectStatus:
        "Campaign architecture, targeting and measurement fully developed; figures are structural, not a reported media spend.",
      role: "Paid Search Strategist — account structure, keywords, audiences, measurement",
      tools: "Google Ads, Keyword Planner, YouTube, Performance Max",
      pdf: "portfolio",
      sections: [
        {
          label: "The Challenge",
          title: "Campaigns that work as one funnel",
          blocks: [
            {
              t: "p",
              text: "A strategy developed for Praktiker.bg's categories: the campaign types shouldn't compete for the same click, they should cover different stages of the same purchase decision — from someone planning a renovation to someone actively searching for a product.",
            },
            {
              t: "flow",
              items: [
                {
                  title: "Upper · YouTube",
                  body: "Awareness among people planning a renovation or garden project",
                },
                { title: "Mid · Demand Gen", body: "Remarketing to site visitors" },
                {
                  title: "Lower · Search + PMax",
                  body: "Captures active search and maximizes conversions",
                },
                { title: "Retention", body: "Cross-sell to existing customers" },
              ],
            },
          ],
        },
        {
          label: "My Approach",
          title: "Measurement first, keywords second",
          blocks: [
            {
              t: "table",
              head: ["Level", "Conversion"],
              rows: [
                ["Primary", "Completed purchase · dynamic value · Transaction ID"],
                ["Secondary", "Add to cart · Begin checkout · Call · Newsletter signup"],
              ],
            },
            {
              t: "p",
              text: "The point isn't just to 'track sales' but to distinguish an add-to-cart from a completed purchase — that distinction is what makes ROAS optimization possible.",
            },
            {
              t: "table",
              head: ["Intent", "Example"],
              rows: [
                ["Category", "garden furniture"],
                ["Product", "garden gazebo 3x3"],
                ["Commercial", "garden gazebo price"],
                ["Transactional", "buy garden gazebo online"],
                ["Brand + product", "praktiker garden furniture"],
              ],
            },
          ],
        },
        {
          label: "Strategy & Execution",
          title: "Campaign roles and audience logic",
          blocks: [
            {
              t: "cards",
              items: [
                {
                  meta: "Search",
                  title: "Brand protection",
                  body: "Target impression share bidding at 95% on [praktiker], [praktiker.bg] and phrase variants — defending the cheapest demand in the account.",
                },
                {
                  meta: "YouTube",
                  title: "Views campaign",
                  body: "Frequency cap of 2 impressions and 1 view per day, with 4,620 children's YouTube placements excluded. Hook: 'One project. Dozens of tasks. All in one place.'",
                },
              ],
            },
            {
              t: "table",
              head: ["Audience", "Definition"],
              rows: [
                ["Product viewers", "Visited a product page in 30 days, no add to cart"],
                ["Cart abandoners", "Added to cart in 14 days, no purchase"],
                ["Checkout abandoners", "Started checkout in 7 days, no completed order"],
                ["Existing customers", "Purchased in the last 180 days — cross-sell"],
              ],
            },
            {
              t: "stats",
              items: [
                { value: "3", label: "Performance Max asset groups" },
                { value: "15", label: "headlines per group" },
                { value: "19", label: "images per group" },
                { value: "1", label: "video per group" },
              ],
            },
            {
              t: "callout",
              label: "Finding",
              text: "Some headlines repeated across the three ad groups. A next iteration would replace them with product-specific messaging. Gaming sites and 140 mobile app categories were excluded from placements.",
            },
          ],
        },
        {
          label: "Measurement Framework",
          title: "Profitability, not clicks",
          blocks: [
            {
              t: "twoCol",
              cols: [
                {
                  title: "First 30 days · Validation",
                  items: [
                    "Verify conversion tracking",
                    "Analyze search terms",
                    "Add negative keywords",
                    "Pause weak ads",
                  ],
                },
                {
                  title: "After data · Scale",
                  items: [
                    "Reallocate budget by ROAS",
                    "Finer segmentation",
                    "New audiences and creatives",
                  ],
                },
              ],
            },
            {
              t: "callout",
              label: "Recommendation",
              text: "The business objective is profitable online revenue — performance is judged on conversion value, ROAS, CPA and category-level profitability, not clicks or impressions.",
            },
          ],
        },
      ],
      takeaways: [
        "Campaign types are roles in one funnel, not separate accounts competing for the same click.",
        "Conversion setup decides whether optimization is possible at all.",
        "Keyword research has to cover every level of purchase intent, not just category terms.",
        "Asset groups should be prioritized by business logic: bestsellers, high-margin products, seasonal promotions.",
      ],
      closing:
        "Campaign setup is only the beginning. Real performance comes from accurate tracking, relevant segmentation and decisions based on profitability.",
    },
    {
      slug: "email-marketing-brevo",
      num: "03",
      date: "Mar 2026",
      theme: "digital",
      kind: "concept",
      scope:
        "6-step journey from sign-up to consultation · 5 behavioural segments (A–E) · A/B subject-line test",
      title: "Email Marketing — Brevo",
      subtitle:
        "A lead generation and nurture system: offer, segmentation, automation and the metrics that judge it.",
      oneLiner: "A lead generation and nurture system built around behavior, not broadcasts.",
      tags: ["Brevo", "Segmentation", "Automation", "Lead nurture"],
      projectType: "Strategic Portfolio Case Study",
      projectStatus: "Proposed system and target metrics — not reported end results.",
      role: "Email / CRM Strategist — offer, segmentation, copy, automation",
      tools: "Brevo, copywriting, segmentation, automation, email design",
      pdf: "portfolio",
      sections: [
        {
          label: "The Challenge",
          title: "Growth that depends on the owner's day",
          blocks: [
            {
              t: "p",
              text: "Small and mid-sized businesses have customers and some visibility, but growth depends far too heavily on the owner's daily effort, with no predictable system for attracting and developing prospects.",
            },
            {
              t: "callout",
              label: "Goal",
              text: "Build an email system that attracts new contacts, segments them by behavior, delivers value before selling, and routes the most engaged toward a free consultation.",
            },
            {
              t: "table",
              head: ["Segment", "Situation", "CTA"],
              rows: [
                [
                  "Established owners",
                  "A working business that still depends entirely on the owner",
                  "Free 20-minute consultation",
                ],
                [
                  "Growth-limited",
                  "A business with potential but no predictable client flow",
                  "Free 30-day content growth plan",
                ],
              ],
            },
            {
              t: "callout",
              label: "Finding",
              text: "The two segments have different immediate problems — one has no time, the other has no predictable revenue. The shared problem is the absence of a system that consistently converts interest into qualified leads.",
            },
          ],
        },
        {
          label: "My Approach",
          title: "Behavioral segmentation",
          blocks: [
            {
              t: "table",
              head: ["Segment", "Trigger", "Goal"],
              rows: [
                [
                  "A · New subscriber",
                  "Signed up, no consultation booked within 7–14 days",
                  "Education and trust",
                ],
                [
                  "B · Engaged lead",
                  "Clicked a CTA or visited the services page",
                  "Reinforce interest",
                ],
                ["C · Past client", "No active service or purchase", "Reactivation"],
                [
                  "D · Booked consultation",
                  "Booked but call not yet held",
                  "Preparation, lower no-show risk",
                ],
                ["E · Won client", "Confirmed purchase or contract", "Onboarding and retention"],
              ],
            },
            {
              t: "callout",
              label: "Finding",
              text: "A booked consultation is not a won client. The two stages need different messages, goals and automation conditions — preparation before the call versus onboarding after a real purchase.",
            },
          ],
        },
        {
          label: "Strategy & Execution",
          title: "Journey, automation and testing",
          blocks: [
            {
              t: "flow",
              items: [
                { title: "Subscription form" },
                { title: "Lead magnet" },
                { title: "Welcome email" },
                { title: "Nurture sequence" },
                { title: "Behavioral segmentation" },
                { title: "Consultation CTA" },
              ],
            },
            {
              t: "twoCol",
              cols: [
                {
                  title: "A/B test · Variant A — problem",
                  items: ["\u201cWorking more, but the profit stays the same?\u201d"],
                },
                {
                  title: "A/B test · Variant B — outcome + value",
                  items: ["\u201cA 30-day plan for a more predictable flow of clients\u201d"],
                },
              ],
            },
            {
              t: "p",
              text: "The primary diagnostic metric is Unique Open Rate, with Delivery Rate, Unsubscribe Rate and Spam Complaint Rate as controls, and CTR to the lead magnet or consultation page as the next business metric. The winner shouldn't be chosen on Open Rate alone if a higher open doesn't lead to more qualified action.",
            },
          ],
        },
        {
          label: "Measurement Framework",
          title: "Diagnostic vs business metrics",
          blocks: [
            {
              t: "twoCol",
              cols: [
                {
                  title: "Diagnostic metrics",
                  items: [
                    "Delivery Rate",
                    "Bounce Rate",
                    "Unique Open Rate",
                    "CTR",
                    "CTOR",
                    "Unsubscribe Rate",
                  ],
                },
                {
                  title: "Business metrics",
                  items: [
                    "Lead magnet conversion",
                    "Booked consultations",
                    "Share of qualified leads",
                    "Consultation → client conversion",
                    "Clients acquired through email",
                    "Revenue / customer value from email, where data allows",
                  ],
                },
              ],
            },
            {
              t: "callout",
              label: "Finding",
              text: "Open Rate is a diagnostic signal, not a business goal.",
            },
          ],
        },
      ],
      takeaways: [
        "Segmentation should follow behavior and stage, not demographic labels.",
        "Value before the offer is what makes the offer credible.",
        "Every automation branch needs a defined trigger, goal and exit.",
        "The system is judged on qualified leads and clients, not opens.",
      ],
      closing:
        "Email works when it moves someone one defined step closer to a business conversation.",
    },
    {
      slug: "seo-glamira",
      num: "04",
      date: "Feb 2026",
      theme: "digital",
      kind: "academic",
      scope:
        "150+ keyword phrases clustered by intent · metadata for 10 pages · 3 SEO text briefs · 3 link donors evaluated",
      title: "SEO — Glamira.bg",
      subtitle:
        "An SEO strategy developed for Glamira.bg: semantic clusters, content architecture and authority building.",
      oneLiner: "An SEO strategy that connects search intent to category and business value.",
      tags: ["SEO", "Semantic analysis", "Information architecture", "Linkbuilding"],
      projectType: "SoftUni Academic Project",
      projectStatus:
        "Semantic analysis, architecture and prioritization fully developed; no ranking or traffic outcomes are claimed.",
      role: "SEO Strategist — keyword research, architecture, prioritization",
      tools: "Google Search Console, Serpstat, Google Business Profile",
      pdf: "portfolio",
      sections: [
        {
          label: "The Challenge",
          title: "Less dependence on paid acquisition",
          blocks: [
            {
              t: "p",
              text: "The project was framed as a business problem rather than a list of SEO tasks: how can Glamira increase qualified organic search, improve the user path and gradually reduce its dependence on paid traffic?",
            },
            {
              t: "list",
              items: [
                "More qualified organic traffic",
                "More product visits and sales",
                "Stronger organic visibility",
                "Clearer navigation and UX",
                "Better long-term return",
              ],
            },
          ],
        },
        {
          label: "My Approach",
          title: "Over 150 phrases, grouped by intent",
          blocks: [
            {
              t: "p",
              text: "Keywords were grouped by topic, search intent and the page that should own them. The goal isn't a maximum keyword count — it's a structure connecting demand to a product category and business value.",
            },
            {
              t: "table",
              head: ["Keyword cluster", "Intent", "Target page", "Priority"],
              rows: [
                ["Personalized jewellery", "Commercial", "/bizhuta/", "High"],
                ["Men's jewellery", "Commercial", "/maje/", "High"],
                ["Diamond earrings", "Transactional", "/diamanteni-obeci/", "High"],
                ["Personalized gift", "Informational / Commercial", "Guide / category", "Medium"],
              ],
            },
            {
              t: "callout",
              label: "Prioritization formula",
              text: "Priority = business value × search intent × organic opportunity × implementation effort.",
            },
          ],
        },
        {
          label: "Strategy & Execution",
          title: "Architecture, content and authority",
          blocks: [
            {
              t: "table",
              head: ["Page", "Core topic", "Role"],
              rows: [
                ["/maje/", "Men's jewellery", "Category page for a specific audience segment"],
                [
                  "/diamanteni-obeci/",
                  "Diamond earrings",
                  "Strong product and transactional intent",
                ],
                ["/kolieta-nachalo/", "Necklaces", "Broader category routing to subcategories"],
              ],
            },
            {
              t: "keyValue",
              title: "On-page roles",
              rows: [
                {
                  k: "Title",
                  v: "Places the core topic naturally and early, without keyword stacking",
                },
                {
                  k: "Meta description",
                  v: "Not a ranking factor, but shapes perceived relevance and CTR",
                },
                { k: "H1", v: "Confirms topic and intent immediately after the click" },
              ],
            },
            {
              t: "callout",
              label: "Finding",
              text: "Good SEO copy has to answer a user question and make the choice easier first. Keywords only have value when integrated naturally into a genuinely useful page.",
            },
            {
              t: "twoCol",
              cols: [
                {
                  title: "Linkbuilding criteria",
                  items: [
                    "Topical relevance",
                    "A real audience",
                    "Organic visibility",
                    "Authority",
                    "No spam practices",
                  ],
                },
                {
                  title: "Google Business Profile",
                  items: [
                    "Relevance — how well the profile matches the query",
                    "Distance — proximity between user and business",
                    "Prominence — authority, reviews and mentions",
                    "NAP consistency across sources",
                  ],
                },
              ],
            },
          ],
        },
        {
          label: "Measurement Framework",
          title: "Search Console as a diagnostic, not a scoreboard",
          blocks: [
            {
              t: "p",
              text: "Impressions, clicks, CTR, average position and indexing are used to find opportunities and problems — not treated as end goals in themselves. Serpstat was used for competitive analysis (birse.bg as a comparable category competitor) to surface content gaps, not to copy a competitor's structure.",
            },
            {
              t: "callout",
              label: "Decision framework",
              text: "Business potential → search intent → current visibility → required resource → expected effect.",
            },
          ],
        },
      ],
      takeaways: [
        "Every SEO optimization should support a specific business and user goal.",
        "Data directs decisions, but the tool doesn't replace strategic judgment.",
        "Durable organic visibility is built through consistent improvement, not a short traffic spike.",
        "A competitor's gap is an opportunity to investigate, not a ready-made strategy to copy.",
      ],
      closing:
        "SEO isn't ranking for keywords. It's understanding intent and building the most useful path from a search to a business result.",
    },
    {
      slug: "content-marketing",
      num: "05",
      date: "Jan 2026",
      theme: "digital",
      kind: "concept",
      scope:
        "7-step framework from business goal to result · 1 buyer persona · 7-day content calendar across TikTok, Instagram, LinkedIn, email",
      title: "Content Marketing — PN Digital Services",
      subtitle:
        "A content system built from persona and business goal to funnel, calendar and qualified-lead measurement.",
      oneLiner: "A content system built to produce qualified leads, not views.",
      tags: ["Content strategy", "Persona", "SMART goals", "Content calendar"],
      projectType: "Strategic Portfolio Case Study",
      projectStatus:
        "Proposed goals and conversion assumptions that must be validated against real data. Illustrative targets — not achieved results.",
      role: "Content Marketing Strategist — strategy, persona, copywriting, planning",
      tools: "TikTok, Instagram, LinkedIn, email, webinar",
      pdf: "portfolio",
      sections: [
        {
          label: "The Challenge",
          title: "Predictable leads before more paid spend",
          blocks: [
            {
              t: "lead",
              text: "How can high-margin businesses with a proven product — carpentry companies, car dealerships, construction firms and dental practices — build a predictable flow of qualified leads through content, before increasing their paid advertising investment?",
            },
            {
              t: "callout",
              label: "Approach",
              text: "I don't start from \u201cwhat should we post?\u201d but from the business goal, the client's problem and the behavior we want to trigger. The outputs are qualified leads, consultations and clients — not views and followers.",
            },
          ],
        },
        {
          label: "My Approach",
          title: "A seven-step framework",
          blocks: [
            {
              t: "flow",
              items: [
                { title: "Business goal", body: "What is the real objective" },
                { title: "Persona", body: "Who is the client" },
                { title: "SMART goals", body: "A measurable outcome" },
                { title: "Topic", body: "The client's problem" },
                { title: "Format", body: "Channel and content type" },
                { title: "CTA", body: "The next step" },
                { title: "Result", body: "A measurable effect" },
              ],
            },
            {
              t: "p",
              text: "The persona is a business owner with a working product and enough capacity to serve new demand, whose growth is capped by the absence of a repeatable acquisition system rather than by the quality of the offer.",
            },
          ],
        },
        {
          label: "Strategy & Execution",
          title: "Formats, channels and a working calendar",
          blocks: [
            {
              t: "table",
              head: ["Topic", "Format", "Channel"],
              rows: [
                [
                  "Why many businesses pay for marketing without a measurable result",
                  "Short-form video",
                  "TikTok / Reels / Shorts",
                ],
                [
                  "A business without a system always keeps the owner busy",
                  "Carousel, 4–5 steps",
                  "LinkedIn / Instagram",
                ],
                [
                  "The three wrong priorities that stall growth",
                  "Short-form video",
                  "TikTok / Instagram",
                ],
                [
                  "What a predictable client acquisition system looks like",
                  "Case breakdown / webinar clip",
                  "LinkedIn / Email / YouTube",
                ],
              ],
            },
            {
              t: "cards",
              items: [
                { meta: "Mon", title: "Educational", body: "Short-form video" },
                { meta: "Tue", title: "Problem awareness", body: "Post or carousel" },
                { meta: "Wed", title: "Repurposing", body: "Community and research" },
                { meta: "Thu", title: "Long-form", body: "Podcast → clips + LinkedIn" },
                { meta: "Fri", title: "Proof", body: "Case study, objection handling" },
                { meta: "Sat", title: "Conversion", body: "CTA to the lead magnet" },
                { meta: "Sun", title: "Review", body: "Performance analysis and planning" },
              ],
            },
            {
              t: "callout",
              label: "Finding",
              text: "Color-coding by content pillar and funnel stage makes planning, repurposing and delegation easier. The calendar has to work as a process, not a list of posts.",
            },
          ],
        },
        {
          label: "Measurement Framework",
          title: "Leads over reach",
          blocks: [
            {
              t: "callout",
              label: "Recommendation",
              text: "The primary KPIs are qualified leads, booked consultations, show rate, qualified opportunities and clients. Reach, engagement and follower growth are diagnostic signals, not the business goal.",
            },
            {
              t: "p",
              text: "Content-to-conversion tracking runs on UTM parameters, lead source, booked consultations by topic, assisted conversions and lead quality by channel.",
            },
            {
              t: "twoCol",
              cols: [
                {
                  title: "Increases",
                  items: ["Qualified leads", "Trust", "Brand recognition", "Consultation requests"],
                },
                {
                  title: "Decreases",
                  items: ["Dependence on paid acquisition", "Operational load on the owner"],
                },
              ],
            },
          ],
        },
      ],
      takeaways: [
        "Real content marketing starts from the customer and the business problem.",
        "Content has value when it leads to a specific action and a measurable result.",
        "Reach and engagement show distribution; leads and clients show business value.",
        "Different channels need different formats, but must work as one acquisition system.",
      ],
      closing:
        "I don't create content to generate views. I build a system that connects the client's problem, the right message and a measurable next step.",
    },
    {
      slug: "ga4-marketing-analytics",
      num: "06",
      date: "Jun 2026",
      theme: "analytics",
      kind: "academic",
      scope:
        "GA4 demo dataset of 105,010 sessions · 4 traffic sources compared on conversion · e-commerce funnel from view_item to purchase",
      title: "Google Analytics 4 — Marketing Analytics",
      subtitle:
        "A GA4 dataset analyzed to separate fact from hypothesis and produce testable recommendations.",
      oneLiner: "A GA4 dataset read for business value, not traffic volume.",
      tags: ["GA4", "Key Events", "E-commerce", "CRO"],
      projectType: "SoftUni Academic Project",
      projectStatus:
        "The dataset and the analysis are real and independently interpreted; the recommendations are proposed, untested next steps.",
      role: "Marketing Analyst — data interpretation, hypotheses, recommendations",
      tools: "GA4 Reports, Explorations, Traffic Acquisition, Ecommerce Reports, Funnel Analysis",
      pdf: "portfolio",
      sections: [
        {
          label: "The Challenge",
          title: "Does the traffic actually produce business value?",
          blocks: [
            {
              t: "lead",
              text: "Can GA4 show whether acquired traffic leads to real business value, and at which stage users drop off before converting?",
            },
            {
              t: "p",
              text: "Different business models need different measurement frameworks: a lead-based service measures qualified leads, e-commerce measures purchases and revenue, a content platform measures engagement value.",
            },
          ],
        },
        {
          label: "My Approach",
          title: "Findings and hypotheses, kept apart",
          blocks: [
            {
              t: "stats",
              items: [
                { value: "63.4%", label: "of sessions are Direct (66,532 of 105,010)" },
                { value: "26.0%", label: "of views come from the homepage" },
                { value: "20.0%", label: "of views reach /checkout" },
              ],
            },
            {
              t: "callout",
              label: "Finding",
              text: "Volume is concentrated, but GA4 has no recognizable source for most of it.",
            },
            {
              t: "callout",
              label: "Hypothesis",
              text: "A high Direct share may include bookmarks, untagged links, in-app traffic or a campaign tagging problem — not only manually typed addresses.",
            },
          ],
        },
        {
          label: "Strategy & Execution",
          title: "Channel quality over channel size",
          blocks: [
            {
              t: "table",
              head: ["Source", "Sessions", "Purchases", "Conversion rate"],
              rows: [
                ["Google Organic", "1,200", "36", "3%"],
                ["Google CPC", "800", "52", "6.5%"],
                ["Facebook Paid", "1,000", "20", "2%"],
                ["Direct", "400", "18", "4.5%"],
              ],
            },
            {
              t: "callout",
              label: "Finding",
              text: "Google CPC is strongest on the available sessions and purchases, but it cannot be called the most profitable channel — revenue and cost data are missing.",
            },
            {
              t: "callout",
              label: "Recommendation",
              text: "Before increasing budget: check CAC, average order value, ROAS and margin. For Facebook Paid — segment the campaigns, review landing pages and A/B test the messaging.",
            },
            {
              t: "twoCol",
              cols: [
                {
                  title: "Finding — product & revenue",
                  items: [
                    "Google Pen White: 506 units ($880.4) down to 262 units ($489.2) between two periods",
                    "A 48.22% decline in units and 44.43% in revenue",
                    "The unknown-age segment is 799 of 1,578 first-time purchasers (50.63%) and 47.21% of revenue",
                  ],
                },
                {
                  title: "Hypothesis",
                  items: [
                    "Possible causes: seasonality, traffic shift, stock-outs — further analysis of marketing activity is required",
                    "The high unknown share may relate to consent settings or Google Signals limits — a hypothesis, not a confirmed fact",
                  ],
                },
              ],
            },
            {
              t: "flow",
              items: [
                { title: "view_item", body: "Is the audience relevant?" },
                { title: "add_to_cart", body: "Are the page and offer convincing?" },
                { title: "begin_checkout", body: "Is there friction before checkout?" },
                { title: "purchase", body: "Do users complete payment?" },
              ],
            },
          ],
        },
        {
          label: "Measurement Framework",
          title: "Events that count as Key Events",
          blocks: [
            {
              t: "table",
              head: ["Event", "Type", "Key Event?"],
              rows: [
                ["page_view / scroll", "Diagnostic", "No"],
                ["view_item / video_start", "Engagement", "No"],
                ["add_to_cart", "Micro-conversion", "Conditionally"],
                ["newsletter_signup", "Micro-conversion", "Yes"],
                ["purchase", "Macro-conversion", "Yes"],
              ],
            },
            {
              t: "callout",
              label: "Recommendation",
              text: "Compare source/medium, landing pages, desktop vs mobile and each checkout step through funnel exploration — before increasing budget.",
            },
          ],
        },
      ],
      takeaways: [
        "Traffic volume is not business value — channels are judged on Key Events and revenue, not sessions.",
        "Missing data lowers certainty; naming what is missing is part of the analysis.",
        "A finding, a hypothesis and a recommendation are three different things and shouldn't be merged into one 'results' slide.",
        "The useful output of analytics is a testable next step, not a dashboard.",
      ],
      closing: "The data tells the story. The strategy decides what comes next.",
    },
  ],
  projects: {
    title: "Projects",
    distinction:
      "Case studies, videos, campaigns and analyses in one place. The case studies show how I approach a marketing problem from goal to measurement; the videos, campaigns and data projects show the hands-on work. All case studies are academic or concept work — no client results are claimed.",
    items: [
      {
        title: "PN Digital Services",
        kind: "Brand / venture",
        outputs: ["Marketing strategy", "Paid media", "Analytics", "Customer acquisition"],
        body: "My own digital marketing brand for small and mid-sized businesses — the subject of two of the case studies on this site, covering positioning, paid social and the content system behind it.",
        links: [
          { label: "Meta Ads case study", to: "/case-studies/meta-facebook-marketing-strategy" },
          { label: "Content marketing case study", to: "/case-studies/content-marketing" },
        ],
      },
      {
        title: "AI & Automation experiments",
        kind: "Experiments",
        outputs: ["Research workflows", "Content systems", "Marketing automation", "Productivity"],
        body: "Marketing workflows assembled with AI tools — research and briefing, content drafting and repurposing, and automated reporting steps. Built to shorten the distance between a question and a usable draft, with the strategic decisions left to me.",
      },
      {
        title: "Personal brand content system",
        kind: "System",
        outputs: ["LinkedIn", "X", "Case studies", "Educational content"],
        body: "The content pillars, weekly calendar and repurposing routine behind my own publishing — including this website, which is where the case studies, CV and certifications live as one connected system.",
      },
    ],
  },
  cv: {
    title: "CV",
    role: "Junior Digital Marketing & Analytics Specialist",
    location: "Sofia, Bulgaria",
    summaryTitle: "Professional Summary",
    summary:
      "Junior Digital Marketing & Analytics Specialist with hands-on project experience across Meta Ads, Google Ads, SEO, GA4, email marketing and content strategy. I approach marketing by connecting business goals with customer research, funnel analysis, channel strategy and measurable KPIs. My portfolio includes practical case studies showing how I analyze marketing problems, develop strategies and structure measurement frameworks, supported by individual earned course certificates and a Digital Marketing Professional Program at SoftUni with its final qualification in progress and a Marketing degree in progress at UNWE.",
    skillsTitle: "Skills",
    skillGroups: [
      {
        title: "Digital Marketing",
        items: [
          "SEO",
          "Meta Ads",
          "Google Ads",
          "Email Marketing",
          "Content Marketing",
          "Content Strategy",
          "Marketing Strategy",
          "Market Research",
        ],
      },
      {
        title: "Analytics & Data",
        items: [
          "Google Analytics 4",
          "Data Analysis",
          "Data Visualization",
          "Scenario Analysis",
          "Power BI",
          "Excel",
          "Serpstat",
        ],
      },
      {
        title: "AI & Automation",
        items: ["ChatGPT", "Claude", "Google AI Studio", "Jasper AI", "Lovable"],
      },
      { title: "Email / CRM", items: ["Brevo"] },
    ],
    softSkillsLabel: "Soft skills",
    softSkills: [
      "Communication",
      "Analytical thinking",
      "Adaptability",
      "Attention to detail",
      "Problem solving",
      "Resilience",
    ],
    experienceTitle: "Experience",
    experience: [
      {
        role: "Short-Form Video Content Strategist",
        org: "CSKA Armwrestling · Bulgarian Armwrestling Federation",
        period: "Dec 2026 – Present",
        place: "Sofia, Bulgaria",
        hard: "90-video short-form content plan · 4-week pilot with shooting sheets · Inquiry process from comment to first practice · Sponsor mini-offer",
        soft: "Client communication · Planning · Ownership",
      },
      {
        role: "Digital Marketing Projects",
        org: "Independent Projects",
        period: "Jan 2026 – Present",
        place: "Sofia, Bulgaria",
        hard: "SEO strategy (Glamira) · Google Ads strategy (Praktiker) · Email marketing in Brevo · Content strategy · GA4 analysis",
        soft: "Strategic thinking · Customer focus · Self-directed learning",
      },
      {
        role: "Freelance Social Media Strategist",
        org: "Freelance — Digistart, Andvel",
        period: "Nov 2026 – Dec 2026",
        place: "Sofia, Bulgaria",
        hard: "1-month engagement: social media strategy for 2 client companies · Content planning & production · Community management · Strategy handed over so both teams now run it themselves",
        soft: "Client communication · Ownership · Strategic thinking",
      },
      {
        role: "Economist",
        org: "Mother's Home Hospital",
        period: "Jul 2026 – Sep 2026",
        place: "Sofia, Bulgaria",
        hard: "HR administration & employee records · Recruitment & onboarding support · Payroll & leave administration · Polikont HR system",
        soft: "Attention to detail · Confidentiality · Reliability",
      },
      {
        role: "Assembly Technician",
        org: "Festo",
        period: "Feb 2026 – May 2026",
        place: "Sofia, Bulgaria",
        hard: "Technical assembly · Quality control · Process adherence",
        soft: "Attention to detail · Discipline · Teamwork",
      },
      {
        role: "Sales Representative",
        org: "Southwestern Advantage",
        period: "May 2025 – Sep 2025",
        place: "Aurora, Colorado, USA",
        hard: "Direct sales · Customer needs analysis · Presenting solutions · Relationship building",
        soft: "Communication · Negotiation · Resilience in a performance-driven environment",
      },
      {
        role: "Waiter",
        org: "Melia Grand Hermitage",
        period: "May 2023 – Sep 2023",
        place: "Golden Sands, Bulgaria",
        hard: "Customer service · Order & payment handling · Hospitality operations",
        soft: "Communication · Time management · Working under pressure",
      },
    ],
    projectsTitle: "Projects",
    projects: [
      "PN Digital Services — developed marketing strategies and practical case studies across paid media, analytics, SEO, email marketing and content, covering positioning, audience research, funnel architecture, campaign structure and measurement frameworks.",
      "AI & Automation experiments — built marketing workflows for research and briefing, content drafting and repurposing, and automated reporting steps, with strategic decisions kept manual.",
      "Personal brand content system — defined content pillars, a weekly publishing calendar and a repurposing routine, and built this portfolio site as the hub for case studies, CV and certifications.",
    ],
    educationTitle: "Education",
    education: [
      {
        title: "Mathematics, Computer Science & English Language Profile",
        org: "Dr. Petar Beron Mathematics High School, Varna",
        period: "2019 – 2024",
      },
    ],
    certsTitle: "Certifications",
    certsNote:
      "SoftUni Digital course groups: Marketing Fundamentals (Content Marketing, SEO, Email Marketing, Google Ads, Facebook Marketing, Google Analytics) and Content Creation & Management (Copywriting Secrets, Content Management), plus AI and content courses — 2025–2026.",
    languagesTitle: "Languages",
    languages: [
      { name: "Bulgarian", level: "Native" },
      {
        name: "English",
        level: "C1 · Fluent",
        note: "C1 Certificate — Ezikopedia Language Center",
      },
      { name: "German", level: "A2 · Elementary", note: "Ezikopedia Language Center" },
    ],
    extrasTitle: "Additional",
    extras: ["Driving licence — Category B"],
  },
  certifications: {
    title: "Certifications",
    intro:
      "Structured courses behind the practical work. The certificates support the case studies — they aren't the headline.",
    featuredTitle: "Featured",
    verify: "View Credential",
    categories: [
      {
        // Only the 3 newest certificates. Content Management dropped out and was removed:
        // it is covered by the Content Creation & Management group.
        title: "New Earned Certificates",
        items: [
          {
            name: "Implementing AI in Business",
            meta: "SoftUni AI · Nov 2026",
            url: certificateLinks.aiInBusiness,
          },
          {
            name: "TikTok Marketing",
            meta: "SoftUni Digital · Oct 2026",
            url: certificateLinks.tiktokMarketing,
          },
          {
            name: "AI for Data Analysis",
            meta: "SoftUni AI · Oct 2026",
            url: certificateLinks.aiDataAnalysis,
          },
        ],
      },
      {
        title: "AI Fundamentals · SoftUni AI",
        folder: "Apr – Nov 2026 · all 7 courses of the module completed",
        items: [
          {
            name: "Implementing AI in Business",
            meta: "SoftUni AI · Nov 2026",
            url: certificateLinks.aiInBusiness,
          },
          {
            name: "AI for Data Analysis",
            meta: "SoftUni AI · Oct 2026",
            url: certificateLinks.aiDataAnalysis,
          },
          {
            name: "AI for Education and Self-Education",
            meta: "SoftUni AI · Oct 2026",
            url: certificateLinks.aiEducation,
          },
          {
            name: "AI for Images, Video and Audio",
            meta: "SoftUni AI · Sep 2026",
            url: certificateLinks.aiMedia,
          },
          {
            name: "AI Privacy, Security and Regulations",
            meta: "SoftUni AI · Jun 2026",
            url: certificateLinks.aiPrivacy,
          },
          {
            name: "AI Automation",
            meta: "SoftUni · Jun 2026",
            url: certificateLinks.aiAutomation,
          },
          {
            name: "Prompt Engineering",
            meta: "SoftUni · Apr 2026",
            url: certificateLinks.promptEngineering,
          },
        ],
      },
      {
        title: "Course Certificate Groups — Not Diplomas",
        items: [
          {
            name: "Content Creation & Management",
            meta: "SoftUni Digital · Sep – Oct 2026",
            note: "Includes: Copywriting Secrets, Content Management",
            url: certificateLinks.contentFolder,
          },
          {
            name: "Marketing Fundamentals",
            meta: "SoftUni Digital · Jan – Jul 2026",
            note: "Includes: Content Marketing, SEO, Email Marketing, Google Ads, Facebook Marketing, Google Analytics",
            url: certificateLinks.marketingFolder,
          },
        ],
      },
      {
        title: "Digital Marketing & Growth",
        items: [
          { name: "CapCut", meta: "SoftUni Digital · Sep 2026", url: certificateLinks.capcut },
          {
            name: "Workshop: AI Content Creator",
            meta: "SoftUni Digital · Sep 2026",
            url: certificateLinks.contentCreator,
          },
          {
            name: "Marketing Basics",
            meta: "SoftUni · Nov 2025",
            url: certificateLinks.marketingBasics,
          },
        ],
      },
      {
        title: "AI & Automation",
        items: [
          { name: "AI Apps Basics", meta: "SoftUni AI · Aug 2026", url: certificateLinks.aiApps },
          { name: "AI Mastery", meta: "Coursiv · May 2026" },
          { name: "AI Basics", meta: "SoftUni · Nov 2025", url: certificateLinks.aiBasics },
        ],
      },
      {
        title: "Business & Strategy",
        items: [
          {
            name: "Business Basics",
            meta: "Finance Academy · Mar 2026",
            url: certificateLinks.businessBasics,
          },
          {
            name: "Investing Basics",
            meta: "Finance Academy · Jan 2026",
            url: certificateLinks.investingBasics,
          },
        ],
      },
      {
        title: "Languages",
        items: [
          { name: "English C1", meta: "Ezikopedia Language Center" },
          {
            name: "German A2 (Menschen System)",
            meta: "Ezikopedia Language Center",
          },
        ],
      },
    ],
  },
  contact: {
    title: "Contact",
    intro:
      "Open to marketing roles, collaborations, and freelance projects — reach out and I'll get back to you.",
    name: "Name",
    email: "Email",
    message: "Message",
    send: "Get in Touch",
    directTitle: "Direct",
    note: "The form opens your email client with the message ready to send.",
    validation: {
      name: "Please enter your name.",
      email: "Please enter a valid email address.",
      message: "Please write a short message.",
    },
    success: "Your email client should now be open with the message ready.",
    photoAlt: "Presiyan Nedev",
  },
  footer: {
    rights: "All rights reserved.",
    built: "Junior Digital Marketing & Analytics Specialist · Sofia, Bulgaria",
  },
  meta: {
    home: {
      title: "Presiyan Nedev | Digital Marketing Portfolio",
      description:
        "Digital marketing portfolio of Presiyan Nedev featuring case studies across Meta Ads, Google Ads, SEO, GA4, email marketing, content strategy and marketing analytics.",
    },
    about: {
      title: "About — Presiyan Nedev, Junior Digital Marketing & Analytics Specialist",
      description:
        "How I approach marketing as a system: business goal, research, insight, strategy, execution, measurement and improvement.",
    },
    caseStudies: {
      title: "Case Studies — Presiyan Nedev",
      description:
        "Six marketing case studies across Meta Ads, GA4, Google Ads, SEO, email marketing and content strategy — from business goal to measurement.",
    },
    projects: {
      title: "Projects — Presiyan Nedev",
      description:
        "Marketing case studies (Meta Ads, Google Ads, SEO, email, content, GA4), short-form video, copywriting campaigns and Excel data analysis — all in one place.",
    },
    cv: {
      title: "CV — Presiyan Nedev, Junior Digital Marketing & Analytics Specialist",
      description:
        "Experience, skills, education and certifications of Presiyan Nedev — junior digital marketing & analytics specialist based in Sofia, Bulgaria.",
    },
    certifications: {
      title: "Certifications — Presiyan Nedev",
      description:
        "Verified certificates in Google Analytics, Google Ads, SEO, email marketing, content marketing, AI automation and prompt engineering.",
    },
    contact: {
      title: "Contact — Presiyan Nedev",
      description:
        "Get in touch about marketing roles, collaborations and freelance projects. Email pndigitalservices@gmail.com or connect on LinkedIn.",
    },
  },
};
