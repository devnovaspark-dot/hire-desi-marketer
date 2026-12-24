export interface DmServiceTab {
  id: string;
  tabLabel: string;
  tag: string;
  tabTitle: string;
  diagramBoxes: { title: string; subtitle: string }[];
  diagramCentre: string;
  statusLine: string;
  h3: string;
  text: string;
  bullets: string[];
  buttonText: string;
  smallText: string;
}

export interface DmIndustryTab {
  id: string;
  tabLabel: string;
  tag: string;
  badge: string;
  h3: string;
  text: string;
  trustLine: string;
  items: string[];
  moreItems: string[];
  buttonText: string;
}

export interface DmProcessStep {
  id: string;
  tabLabel: string;
  stepLabel: string;
  duration: string;
  cardLine: string;
  h3: string;
  text: string;
  bullets: string[];
  highlightBar: string;
  sidePanelTitle: string;
  sidePanelBoxes: { title: string; subtitle: string }[];
  sidePanelFooter: string;
  buttonText: string;
  smallText: string;
}

export interface DmExampleSetup {
  id: string;
  cardLabel: string;
  cardBadge: string;
  cardTitle: string;
  cardLine: string;
  panelTags: string[];
  h3: string;
  text: string;
  tiles: { value: string; label: string }[];
  roles: string[];
  buttonText: string;
}

export interface DmPillar {
  id: string;
  title: string;
  tag: string;
  panelLabel: string;
  panelText: string;
  facts: { label: string; value: string }[];
  buttonText: string;
}

export interface DmFaq {
  question: string;
  answer: string;
}

export const DM_HERO_CHIPS = [
  { label: "Hourly Help", value: "From $8/hr" },
  { label: "Growth Bundle", value: "$999/mo" },
  { label: "Dedicated Squads", value: "3, 5, or 7 People" },
  { label: "Your Accounts", value: "You Own Them" },
];

export const DM_SERVICES: DmServiceTab[] = [
  {
    id: "seo-ai",
    tabLabel: "SEO and AI Search",
    tag: "Google + AI Answers",
    tabTitle: "SEO and AI Search",
    diagramBoxes: [
      { title: "Site Fixes", subtitle: "Speed and errors" },
      { title: "Keywords", subtitle: "What buyers type" },
      { title: "Content", subtitle: "Pages that answer" },
      { title: "Local SEO", subtitle: "Maps and reviews" },
    ],
    diagramCentre: "Your SEO Plan",
    statusLine: "Fixing pages in order of impact | Reviewed weekly",
    h3: "Get Found When Buyers Search",
    text: "We fix what's holding your site back, then build pages around the words your customers type. The same work helps tools like ChatGPT and Perplexity understand and mention your brand.",
    bullets: [
      "A full site check with a clear fix list",
      "Keyword plan and page updates every month",
      "Rankings and traffic in one simple report",
    ],
    buttonText: "Talk to an SEO Specialist",
    smallText: "No lock-in • Your Search Console stays yours",
  },
  {
    id: "paid-ads",
    tabLabel: "Paid Ads",
    tag: "Google, Meta + LinkedIn",
    tabTitle: "Paid Ads Management",
    diagramBoxes: [
      { title: "Search Ads", subtitle: "Ready to buy" },
      { title: "Social Ads", subtitle: "New audiences" },
      { title: "Retargeting", subtitle: "Past visitors" },
      { title: "Tracking", subtitle: "Calls and forms" },
    ],
    diagramCentre: "Your Ad Account",
    statusLine: "Checking spend against leads | Daily checks",
    h3: "A Strategic Ads Agency Partnership That Watches Every Dollar",
    text: "Your media buyer works inside your own ad account, so you can see every change. They test new ads, cut the ones that waste money and tell you what each lead costs.",
    bullets: [
      "Campaign setup and tracking for calls, forms and sales",
      "Fresh ad copy and creative tests",
      "A weekly note on spend, leads and next steps",
    ],
    buttonText: "Discuss My Ad Account",
    smallText: "You pay Google and Meta directly • Full account access",
  },
  {
    id: "content-social",
    tabLabel: "Content and Social",
    tag: "Blogs, Reels + Posts",
    tabTitle: "Content and Social Media",
    diagramBoxes: [
      { title: "Blogs", subtitle: "Answers for buyers" },
      { title: "Reels", subtitle: "Short videos" },
      { title: "Graphics", subtitle: "On-brand posts" },
      { title: "Community", subtitle: "Replies and comments" },
    ],
    diagramCentre: "One Content Calendar",
    statusLine: "Next month's posts in review | You approve first",
    h3: "Keep Posting, Even in Your Busiest Month",
    text: "Writers, designers and video editors work from one calendar. You check the plan once, and posts go out on time. Your brand sounds the same on the blog, on Instagram and in your ads.",
    bullets: [
      "A monthly calendar for you to approve",
      "Blog posts, graphics and edited Reels",
      "Someone to publish posts and reply to comments",
    ],
    buttonText: "Plan My Content",
    smallText: "Nothing goes live without your OK",
  },
  {
    id: "email-crm",
    tabLabel: "Email and CRM Automation",
    tag: "HubSpot, Salesforce + Mailchimp",
    tabTitle: "Email and CRM Automation",
    diagramBoxes: [
      { title: "New Leads", subtitle: "Quick first reply" },
      { title: "Follow-Ups", subtitle: "Timed emails" },
      { title: "Old Leads", subtitle: "Win-back notes" },
      { title: "Sales Alerts", subtitle: "Who to call" },
    ],
    diagramCentre: "Your Customer List",
    statusLine: "Sorting new leads by interest | Every lead tracked",
    h3: "Follow Up With Every Lead, Every Time",
    text: "Leads go cold when nobody replies. We set up emails that go out by themselves and keep your customer list tidy, so your sales team knows who to call first.",
    bullets: [
      "Welcome, follow-up and win-back emails",
      "A clean customer list with clear lead stages",
      "Your forms, ads and email tools connected",
    ],
    buttonText: "Fix My Follow-Ups",
    smallText: "Works with the tools you already pay for",
  },
  {
    id: "websites-landing",
    tabLabel: "Websites and Landing Pages",
    tag: "WordPress, Shopify + Webflow",
    tabTitle: "Websites and Landing Pages",
    diagramBoxes: [
      { title: "Page Copy", subtitle: "Clear offer" },
      { title: "Design", subtitle: "Easy on phones" },
      { title: "Speed", subtitle: "Fast to load" },
      { title: "Testing", subtitle: "Better forms" },
    ],
    diagramCentre: "Your Landing Page",
    statusLine: "Testing a shorter contact form | Built to get enquiries",
    h3: "Send Paid Clicks to a Page That Sells",
    text: "An ad can only bring people to your site. We build the page that gets them to call, book or buy, and we keep improving it once real visitors arrive.",
    bullets: [
      "Landing pages for each campaign or service",
      "Mobile and speed fixes on your current site",
      "Headline, form and button tests",
    ],
    buttonText: "Improve My Pages",
    smallText: "You own the code and the design files",
  },
  {
    id: "agency-support",
    tabLabel: "Support for Agencies",
    tag: "For Marketing Agencies",
    tabTitle: "Extra Hands for Agencies",
    diagramBoxes: [
      { title: "Your Client", subtitle: "Knows only you" },
      { title: "Your Brief", subtitle: "Goals and dates" },
      { title: "Our Team", subtitle: "Does the work" },
      { title: "Your Review", subtitle: "Final say" },
    ],
    diagramCentre: "Your Agency's Brand",
    statusLine: "Work ready for your review | NDA on request",
    h3: "Take On More Clients Without More Hiring",
    text: "You sold the project. Now you need people to deliver it. Our specialists do the SEO, ads, content or design in the background, and your agency stays the only name your client sees.",
    bullets: [
      "Specialists who work to your process and deadlines",
      "Reports ready for your own logo",
      "A signed NDA before you share client details",
    ],
    buttonText: "Discuss an Agency Partnership",
    smallText: "We don't contact your clients",
  },
];

export const DM_VENDOR_COMPARISON = {
  vendors: {
    cardLabel: "The usual setup",
    channelLine: "Example: one freelancer per channel",
    topBadge: "You are the manager",
    boxes: [
      { title: "SEO Freelancer", line1: "Works alone", line2: "Waits on content" },
      { title: "Ads Freelancer", line1: "Works alone", line2: "Sends clicks to old pages" },
      { title: "Content Writer", line1: "Works alone", line2: "Never sees the keywords" },
      { title: "Designer", line1: "Works alone", line2: "Gets briefs late" },
    ],
    centre: "You, Chasing Everyone",
    statusLine: "Handover: from SEO to content | Waiting on a reply",
    message:
      "When nobody shares a plan, small jobs sit for days and you become the go-between.",
    stats: [
      { label: "People to brief", value: "4", note: "One call for each" },
      { label: "Invoices a month", value: "4", note: "Different terms on each" },
      { label: "Reports to read", value: "4", note: "None of them match" },
    ],
    bottomText:
      "Tell us who does what today. We'll show you what one team could take over.",
    buttonText: "Review My Current Setup",
  },
  hdm: {
    cardLabel: "The HDM setup",
    channelLine: "Example: one squad for every channel",
    topBadge: "One shared plan",
    boxes: [
      { title: "SEO", line1: "Shares keywords", line2: "Feeds the content plan" },
      { title: "Paid Ads", line1: "Shares search terms", line2: "Shows what sells" },
      { title: "Content", line1: "Writes from real data", line2: "Supports SEO and ads" },
      { title: "Design", line1: "Same calendar", line2: "Files ready on time" },
    ],
    centre: "One Team, One Weekly Call",
    statusLine: "Handover: from SEO to content | Same Slack channel",
    message:
      "The team shares one calendar and one set of goals. You talk to one lead, who keeps everyone on track.",
    stats: [
      { label: "People to brief", value: "1", note: "Your team lead" },
      { label: "Invoices a month", value: "1", note: "A flat squad fee" },
      { label: "Reports to read", value: "1", note: "All channels together" },
    ],
    bottomText: "Keep the vendors you like. We can fill only the gaps.",
    buttonText: "Bring It Under One Team",
  },
};

export const DM_TOOLS = [
  { name: "Google Ads", category: "Paid Search" },
  { name: "Meta Ads Manager", category: "Paid Social" },
  { name: "LinkedIn Campaign Manager", category: "B2B Ads" },
  { name: "Google Search Console", category: "SEO" },
  { name: "GA4 Analytics", category: "Tracking" },
  { name: "Ahrefs & SEMrush", category: "Research" },
  { name: "HubSpot", category: "CRM & Email" },
  { name: "Salesforce", category: "CRM" },
  { name: "Mailchimp & Klaviyo", category: "Email Flows" },
  { name: "WordPress & Webflow", category: "Websites" },
  { name: "Shopify", category: "E-Commerce" },
  { name: "Slack & Microsoft Teams", category: "Daily Comms" },
];

export const DM_INDUSTRIES: DmIndustryTab[] = [
  {
    id: "healthcare",
    tabLabel: "Healthcare",
    tag: "Clinics and Practices",
    badge: "Goal: more booked visits",
    h3: "Fill Your Calendar With the Right Patients",
    text: "Most patients check Google Maps and reviews before they call. We work on both, then run ads for the treatments you want to grow.",
    trustLine: "You approve every health claim before it goes live",
    items: [
      "Google Business Profile for each location",
      "A page for each treatment",
      "Call and booking tracking",
    ],
    moreItems: [
      "Review request messages",
      "Local search ads",
      "Patient education posts",
    ],
    buttonText: "Plan My Clinic Marketing",
  },
  {
    id: "ecommerce",
    tabLabel: "E-Commerce",
    tag: "Online Stores",
    badge: "Goal: profitable orders",
    h3: "Sell More Without Spending Blindly on Ads",
    text: "We clean up your product feed, test new creative and bring back shoppers who left without buying. You'll see which products make money after ad costs.",
    trustLine: "Works with Shopify and WooCommerce",
    items: [
      "Shopping and Meta campaigns",
      "Abandoned cart emails",
      "Product page updates",
    ],
    moreItems: [
      "Category page SEO",
      "Offers for repeat buyers",
      "Product Reels",
    ],
    buttonText: "Grow My Store",
  },
  {
    id: "saas",
    tabLabel: "SaaS & Cloud",
    tag: "Software Companies",
    badge: "Goal: demos and trials",
    h3: "Turn Searches Into Demo Requests",
    text: "Software buyers compare for weeks before they talk to sales. We write the comparison and use-case pages they read, then stay in front of them with ads.",
    trustLine: "Leads tracked from first click to demo",
    items: [
      "Comparison and use-case pages",
      "LinkedIn and Google Search ads",
      "Trial and demo follow-up emails",
    ],
    moreItems: [
      "Product-led blog posts",
      "Case study writing",
      "Lead scoring in your CRM",
    ],
    buttonText: "Get More Demos",
  },
  {
    id: "real-estate",
    tabLabel: "Real Estate",
    tag: "Agents and Developers",
    badge: "Goal: serious enquiries",
    h3: "Spend Less Time on Cold Property Leads",
    text: "We ask budget and location questions in the ad form, so your agents call people who can buy. Each project or area gets its own page.",
    trustLine: "Leads sent to your phone or CRM",
    items: [
      "Lead ads with screening questions",
      "Pages for each project or area",
      "Instant lead alerts",
    ],
    moreItems: [
      "Property video edits",
      "Local SEO by area",
      "Follow-up emails",
    ],
    buttonText: "Get Better Property Leads",
  },
  {
    id: "b2b",
    tabLabel: "B2B Advisory",
    tag: "Consultants and Firms",
    badge: "Goal: qualified calls",
    h3: "Get Known Before the First Meeting",
    text: "Clients hire advisors they already trust. We turn your partners' ideas into articles and LinkedIn posts, then promote them to the job titles you want to reach.",
    trustLine: "Written from interviews with your experts",
    items: [
      "LinkedIn posts for your partners",
      "Service and expertise pages",
      "Ads by job title and company size",
    ],
    moreItems: [
      "Email newsletter",
      "Webinar promotion",
      "Downloadable guides",
    ],
    buttonText: "Bring In Better Clients",
  },
  {
    id: "education",
    tabLabel: "Education",
    tag: "Schools and Courses",
    badge: "Goal: enrolments",
    h3: "Keep Your Next Intake Full",
    text: "Parents and students ask the same few questions every year. We answer them on your site, then plan ads around your admission dates.",
    trustLine: "Campaigns planned around your intake dates",
    items: [
      "Course and program pages",
      "Admission season ads",
      "Enquiry follow-up emails",
    ],
    moreItems: [
      "Student story videos",
      "Open day promotion",
      "Local search SEO",
    ],
    buttonText: "Plan My Next Intake",
  },
  {
    id: "finance",
    tabLabel: "Finance & Wealth",
    tag: "Financial Services",
    badge: "Goal: trusted enquiries",
    h3: "Explain Money Matters in Plain Words",
    text: "People are careful about who handles their money. We write clear guides and service pages that answer hard questions early, before a prospect books a call.",
    trustLine: "Your compliance team signs off first",
    items: [
      "Plain-English guides",
      "Service pages for each audience",
      "Search ads for high-intent terms",
    ],
    moreItems: [
      "Calculator pages",
      "Email education series",
      "Review and reputation help",
    ],
    buttonText: "Build Trust Online",
  },
  {
    id: "travel",
    tabLabel: "Travel & Hospitality",
    tag: "Hotels and Tours",
    badge: "Goal: direct bookings",
    h3: "Win More Bookings on Your Own Site",
    text: "Booking sites take a cut of every stay. We help guests find you first through search, social video and ads for your busy and quiet seasons.",
    trustLine: "Budgets move with your season",
    items: [
      "Destination and room pages",
      "Seasonal ad campaigns",
      "Reels from your own footage",
    ],
    moreItems: [
      "Google Business Profile",
      "Past guest emails",
      "Package landing pages",
    ],
    buttonText: "Get Direct Bookings",
  },
  {
    id: "industrial",
    tabLabel: "Industrial",
    tag: "Manufacturers and Suppliers",
    badge: "Goal: quote requests",
    h3: "Get Found by Buyers With a Spec in Hand",
    text: "Engineers and purchase managers search by part, size and material. We build pages around those searches and make it easy to ask for a quote.",
    trustLine: "Technical details checked by your team",
    items: [
      "Product and spec pages",
      "Quote request forms",
      "Search ads for part names",
    ],
    moreItems: [
      "LinkedIn for trade buyers",
      "Catalogue clean-up",
      "Trade show follow-up",
    ],
    buttonText: "Get More Quote Requests",
  },
];

export const DM_PROCESS_STEPS: DmProcessStep[] = [
  {
    id: "call",
    tabLabel: "Call",
    stepLabel: "Step 1: Free Call",
    duration: "Day 1",
    cardLine: "No cost, no pressure",
    h3: "Tell Us What's Working and What Isn't",
    text: "We talk about your goals, budget and current marketing. If we aren't the right fit, we'll say so.",
    bullets: [
      "A clear view of your main gaps",
      "An honest view on what to outsource",
      "A mutual NDA if you want one",
    ],
    highlightBar: "Free consultation | No obligation",
    sidePanelTitle: "Call notes",
    sidePanelBoxes: [
      { title: "Goal", subtitle: "Leads, sales or traffic" },
      { title: "Budget", subtitle: "What you can spend" },
      { title: "Gaps", subtitle: "Who's missing today" },
    ],
    sidePanelFooter: "Next: your 90-day plan",
    buttonText: "Book My Free Call",
    smallText: "No obligation • Reply within 24 hours",
  },
  {
    id: "plan",
    tabLabel: "Plan",
    stepLabel: "Step 2: Audit and Plan",
    duration: "Within 24 hours",
    cardLine: "90-day roadmap",
    h3: "See Your First 90 Days on Paper",
    text: "We check your site, ads and competitors. Then you get a simple plan that shows what we'd do first and why.",
    bullets: [
      "A 90-day roadmap",
      "A competitor gap check",
      "A suggested team and monthly cost",
    ],
    highlightBar: "Plan sent within 24 hours | Free",
    sidePanelTitle: "90-day plan",
    sidePanelBoxes: [
      { title: "Month 1", subtitle: "Fix and set up" },
      { title: "Month 2", subtitle: "Launch and test" },
      { title: "Month 3", subtitle: "Grow what works" },
    ],
    sidePanelFooter: "You approve the plan",
    buttonText: "Get My 90-Day Plan",
    smallText: "The plan is yours either way",
  },
  {
    id: "team",
    tabLabel: "Team",
    stepLabel: "Step 3: Pick Your Team",
    duration: "Days 2 to 3",
    cardLine: "Hourly, bundle or squad",
    h3: "Choose the People and the Model",
    text: "Start with a few hours, a fixed bundle or a full squad. We match the roles to the plan, so you don't pay for skills you won't use.",
    bullets: [
      "Named people with clear roles",
      "One team lead for daily questions",
      "Pricing and billing terms in writing",
    ],
    highlightBar: "Costs agreed before work starts | No lock-in",
    sidePanelTitle: "Team options",
    sidePanelBoxes: [
      { title: "Hourly", subtitle: "$8/hr" },
      { title: "Bundle", subtitle: "$999/mo" },
      { title: "Squad", subtitle: "From $2,400/mo" },
    ],
    sidePanelFooter: "Change your model later",
    buttonText: "Match Me With a Team",
    smallText: "Prices in US dollars",
  },
  {
    id: "setup",
    tabLabel: "Setup",
    stepLabel: "Step 4: Access and Setup",
    duration: "Days 4 to 5",
    cardLine: "You own every account",
    h3: "We Set Up Inside Your Own Tools",
    text: "You add us to your ad accounts, analytics and Slack or Teams. We check that calls, forms and sales are tracked before any money is spent.",
    bullets: [
      "A simple access checklist",
      "Tracking tested on your key pages",
      "A shared Slack or Teams channel",
    ],
    highlightBar: "Accounts stay in your name | Remove access any time",
    sidePanelTitle: "Access list",
    sidePanelBoxes: [
      { title: "Ads", subtitle: "Partner access" },
      { title: "Website", subtitle: "Editor login" },
      { title: "Analytics", subtitle: "View and edit" },
    ],
    sidePanelFooter: "Tracking tested",
    buttonText: "Ask About Setup",
    smallText: "We never need you to hand over ownership",
  },
  {
    id: "kickoff",
    tabLabel: "Kickoff",
    stepLabel: "Step 5: Kickoff",
    duration: "By day 7",
    cardLine: "Meet the team",
    h3: "Meet the People Doing the Work",
    text: "Your team joins a video call, walks through the first week and takes your brand notes. Then the work starts.",
    bullets: [
      "A live intro with your specialists",
      "A first-week task list",
      "Agreed hours, contacts and approval steps",
    ],
    highlightBar: "Squads ready in 7 days | Named team",
    sidePanelTitle: "Week 1",
    sidePanelBoxes: [
      { title: "Monday", subtitle: "Kickoff call" },
      { title: "Midweek", subtitle: "First tasks" },
      { title: "Friday", subtitle: "First update" },
    ],
    sidePanelFooter: "Task board shared",
    buttonText: "Start My Kickoff",
    smallText: "Growth Bundle can start in 48 hours",
  },
  {
    id: "weekly",
    tabLabel: "Weekly Work",
    stepLabel: "Step 6: Weekly Work",
    duration: "Every week",
    cardLine: "One call, one update",
    h3: "Know What Got Done This Week",
    text: "The team works through the plan and keeps you posted in chat. Once a week, you get on a call to look at results and pick what comes next.",
    bullets: [
      "A weekly review call",
      "A live results dashboard",
      "A task list for the week ahead",
    ],
    highlightBar: "Weekly review call | Direct chat",
    sidePanelTitle: "This week",
    sidePanelBoxes: [
      { title: "Done", subtitle: "Tasks finished" },
      { title: "Now", subtitle: "In progress" },
      { title: "Next", subtitle: "Needs your OK" },
    ],
    sidePanelFooter: "Dashboard open any time",
    buttonText: "See How We Report",
    smallText: "Talk to your team directly in Slack or Teams",
  },
  {
    id: "review",
    tabLabel: "Review",
    stepLabel: "Step 7: Review and Scale",
    duration: "Every month",
    cardLine: "Add or cut roles",
    h3: "Keep What Works and Change What Doesn't",
    text: "Each month, we compare results with the plan. You can add a role, shift budget to a stronger channel or scale back.",
    bullets: [
      "A plain summary of results",
      "A plan for the next 30 days",
      "Advice on which roles to add or drop",
    ],
    highlightBar: "No long-term contract | Scale up or down",
    sidePanelTitle: "Monthly review",
    sidePanelBoxes: [
      { title: "Keep", subtitle: "Channels that pay" },
      { title: "Fix", subtitle: "Work that lags" },
      { title: "Stop", subtitle: "Spend that fails" },
    ],
    sidePanelFooter: "Next 30 days agreed",
    buttonText: "Talk About Scaling",
    smallText: "A strategic agency partnership should be easy to adjust",
  },
];

export const DM_EXAMPLE_SETUPS: DmExampleSetup[] = [
  {
    id: "agency",
    cardLabel: "Agency",
    cardBadge: "5-person squad",
    cardTitle: "Marketing Agency",
    cardLine: "Extra delivery behind your brand",
    panelTags: ["Agency", "Client Delivery"],
    h3: "An Agency With More Clients Than Hands",
    text: "Your account managers keep the client calls. Our squad handles the SEO, ads and content each week and sends finished work to you for review.",
    tiles: [
      { value: "5 People", label: "Team size" },
      { value: "$3,999/mo", label: "Squad price" },
      { value: "Your Logo", label: "On every report" },
    ],
    roles: ["Marketing Manager", "SEO", "Paid Ads", "Social Media", "Content Writer"],
    buttonText: "Set Up My Agency Team",
  },
  {
    id: "ecommerce",
    cardLabel: "E-Commerce",
    cardBadge: "3-person squad",
    cardTitle: "Online Store",
    cardLine: "Ads, SEO and social",
    panelTags: ["E-Commerce", "Direct to Customer"],
    h3: "A Store That Relies Too Much on One Ad Channel",
    text: "The ads specialist tests Google and Meta side by side. SEO builds up category pages, and social gives you new creative to test.",
    tiles: [
      { value: "3 People", label: "Team size" },
      { value: "$2,400/mo", label: "Squad price" },
      { value: "Google + Meta", label: "Main channels" },
    ],
    roles: ["Performance Marketer", "SEO Specialist", "Social Media Marketer"],
    buttonText: "Plan My Store Team",
  },
  {
    id: "clinic",
    cardLabel: "Healthcare",
    cardBadge: "Growth Bundle",
    cardTitle: "Local Clinic",
    cardLine: "Maps, ads and content",
    panelTags: ["Healthcare", "Local Search"],
    h3: "A Clinic That Wants More Local Bookings",
    text: "The bundle covers the site fixes, local ads and monthly articles. The front desk can see which calls came from marketing.",
    tiles: [
      { value: "Shared Team", label: "Team type" },
      { value: "$999/mo", label: "Fixed fee" },
      { value: "4 Articles", label: "Every month" },
    ],
    roles: ["SEO", "Google Ads", "Meta Ads", "Content", "Design"],
    buttonText: "Plan My Clinic Setup",
  },
  {
    id: "saas",
    cardLabel: "SaaS",
    cardBadge: "7-person squad",
    cardTitle: "Software Company",
    cardLine: "A full remote marketing team",
    panelTags: ["SaaS", "B2B"],
    h3: "A Software Team With No Marketing Department",
    text: "A project manager runs the plan while writers, designers, ad buyers and a developer ship the work. Your founder joins one call a week.",
    tiles: [
      { value: "7 People", label: "Team size" },
      { value: "$5,499/mo", label: "Squad price" },
      { value: "1 Call", label: "Every week" },
    ],
    roles: [
      "Project Manager",
      "SEO Lead",
      "Media Buyer",
      "Social",
      "Copywriter",
      "Designer",
      "Web Developer",
    ],
    buttonText: "Build My Marketing Team",
  },
];

export const DM_PILLARS: DmPillar[] = [
  {
    id: "in-house",
    title: "In-House Team",
    tag: "240+ Marketers",
    panelLabel: "Pillar 01 · People",
    panelText:
      "Your work stays with our own salaried staff in Bhubaneswar. We don't pass it to freelancers.",
    facts: [
      { label: "Team", value: "240+ In-House" },
      { label: "Office", value: "Bhubaneswar, India" },
      { label: "Freelancers", value: "None" },
    ],
    buttonText: "Meet the Team",
  },
  {
    id: "clear-pricing",
    title: "Clear Pricing",
    tag: "From $8/hr",
    panelLabel: "Pillar 02 · Cost",
    panelText:
      "You see the price before work starts, including any setup fee. Hourly work comes with tracked time.",
    facts: [
      { label: "Hourly", value: "$8/hr" },
      { label: "Bundle", value: "$999/mo" },
      { label: "Squads", value: "From $2,400/mo" },
    ],
    buttonText: "Get a Price",
  },
  {
    id: "ownership",
    title: "You Own Everything",
    tag: "Your Accounts",
    panelLabel: "Pillar 03 · Ownership",
    panelText:
      "Ad accounts, content, design files and data stay in your name. If you leave, they stay with you.",
    facts: [
      { label: "Ad Accounts", value: "Yours" },
      { label: "Content and Files", value: "Yours" },
      { label: "NDA", value: "On request" },
    ],
    buttonText: "Ask About Ownership",
  },
  {
    id: "easy-to-reach",
    title: "Easy to Reach",
    tag: "Weekly Calls",
    panelLabel: "Pillar 04 · Contact",
    panelText:
      "Message the people doing the work in Slack or Teams. No ticket system, and no waiting for a monthly report.",
    facts: [
      { label: "Chat", value: "Slack or Teams" },
      { label: "Review Call", value: "Every week" },
      { label: "Contract", value: "No lock-in" },
    ],
    buttonText: "Schedule a Call",
  },
];

export const DM_FAQS: DmFaq[] = [
  {
    question: "1. What is a digital marketing outsourcing partner?",
    answer:
      "A digital marketing outsourcing partner is an outside team that plans and runs your online marketing for you. Hire Desi Marketer is a digital marketing outsourcing partner in India for agencies and growing brands that need SEO, ads, content and social media help. You keep control of the goals, budget and accounts.",
  },
  {
    question: "2. How much does it cost to outsource digital marketing services to India?",
    answer:
      "Our prices start at $8 an hour. The Growth Bundle is $999 a month, and dedicated squads cost $2,400 for three people, $3,999 for five and $5,499 for seven. Your ad spend is separate and goes straight to Google or Meta.",
  },
  {
    question: "3. Do you work with marketing agencies?",
    answer:
      "Yes. Agencies use us as a digital marketing agency partner when they have more client work than people. We work in the background, follow your process and sign an NDA, and you stay in charge of the client relationship.",
  },
  {
    question: "4. What is the difference between a partner and a freelancer?",
    answer:
      "A freelancer usually covers one skill and works alone. A partner gives you several specialists, a team lead and a shared plan. For a single small job, a freelancer may be all you need.",
  },
  {
    question: "5. How fast can you start?",
    answer:
      "The Growth Bundle can start in 48 hours, and dedicated squads can be ready in 7 days. The exact date depends on your scope and how quickly we get access to your accounts.",
  },
  {
    question: "6. Do I have to sign a long-term contract?",
    answer:
      "No. There is no long-term lock-in on any plan. We explain billing terms and any setup fee before work starts.",
  },
  {
    question: "7. Will your team work in my time zone?",
    answer:
      "Yes, for part of each day. Our team shares working hours with the US, Canada, the UK and Australia. That leaves time for live calls and same-day replies, and some work gets done while you're offline.",
  },
  {
    question: "8. Who owns the ad accounts, content and data?",
    answer:
      "You do. We work inside your accounts with the access you give us, and you can remove it at any time. Content and design files made for you are yours to keep.",
  },
  {
    question: "9. How will I know the work is getting results?",
    answer:
      "You get a live dashboard and a weekly review call. We track the numbers tied to your goal, such as leads, sales or booked calls. Paid ads can show early signs within weeks, while SEO usually takes several months.",
  },
  {
    question: "10. Can you work with my in-house team?",
    answer:
      "Yes. Many businesses keep strategy and brand in-house and outsource the daily work. We can take one channel, fill a skill gap or support your marketing manager with a full squad.",
  },
];
