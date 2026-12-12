    (function () {
      var CASE_STUDIES = {
        "google-search-ads": {
          badge: "Google Search Ads",
          title: "Hyper-Local Google Search Ads Setup",
          subtitle: "Structuring high-intent local search campaigns with zip-code targeting, negative keyword filtering, and conversion-focused ad copy to generate predictable service leads.",
          industry: "Local Home & Trade Services",
          platform: "Google Search Ads, GTM, GA4",
          objective: "Qualified Phone & Quote Leads",
          outcome: "7.50% Lead CVR • 4.31% CTR",
          challenge: "Local service providers often waste 30% to 45% of their Google Ads spend on broad-match queries, DIY searches, job seekers, and clicks outside their actual service radius. The goal was to build a clean, high-intent campaign structure that captures homeowners ready to book immediately.",
          strategyIntro: "We segmented services by buyer intent and locked down geographic and search-term controls before scaling daily spend:",
          steps: [
            { title: "1. Intent-Based Ad Group Architecture", desc: "Separated core services into tightly themed Exact and Phrase Match ad groups so ad headlines directly matched what the homeowner typed into Google." },
            { title: "2. Zip-Code & Presence-Only Geo Targeting", desc: "Configured location settings strictly to 'Presence: People in or regularly in your targeted locations' to eliminate out-of-state and non-serviceable traffic." },
            { title: "3. Proactive Negative Keyword Shield", desc: "Applied an extensive negative keyword list blocking free, DIY, salary, jobs, reviews, and competitor brand waste from day one." },
            { title: "4. Call & Quote Form Conversion Tracking", desc: "Tracked real phone calls and quote form submissions as primary conversions so automated bidding optimized for actual leads rather than cheap clicks." }
          ],
          resultsText: "The restructured search campaign achieved a 4.31% click-through rate (CTR) and a 7.50% lead conversion rate while maintaining disciplined cost-per-lead across core service areas.",
          kpis: [
            { value: "7.50%", label: "Lead Conversion Rate" },
            { value: "4.31%", label: "Search Ad CTR" },
            { value: "100%", label: "Geo-Verified Traffic" },
            { value: "24/7", label: "Lead Attribution" }
          ],
          proofImg: "assets/img/portfolio/gads.jpg",
          proofCaption: "Google Search Ads performance dashboard verifying click-through rate, conversions, and cost efficiency."
        },
        "meta-ads-funnel": {
          badge: "Meta (Facebook & IG) Ads",
          title: "Meta Ads Lead & Sales Funnel",
          subtitle: "Building a multi-stage Facebook and Instagram acquisition funnel combining Advantage+ campaigns, high-converting creatives, and warm retargeting.",
          industry: "E-Commerce & Local Service Brands",
          platform: "Meta Ads Manager, Pixel + CAPI",
          objective: "Scalable Purchases & Qualified Leads",
          outcome: "4.54x Average ROAS • $9.73 CPA",
          challenge: "Single-ad-set boosting and unsegmented cold audiences quickly hit creative fatigue and rising acquisition costs. Furthermore, iOS privacy restrictions caused incomplete browser-only tracking, starving Meta's delivery algorithm of purchase and lead signals.",
          strategyIntro: "We implemented a full-funnel campaign structure paired with server-side event matching to guide prospects from discovery to conversion:",
          steps: [
            { title: "1. Prospecting & Advantage+ Scaling", desc: "Launched structured prospecting campaigns alongside Advantage+ Shopping/Sales campaigns to let Meta's machine learning find high-converting buyers." },
            { title: "2. High-Contrast Scroll-Stopping Creatives", desc: "Tested benefit-led visual hooks, clear offer callouts, and social proof cards tailored for mobile feed and story placements." },
            { title: "3. Warm Retargeting & Lookalike Expansion", desc: "Built custom retargeting pools for video viewers, website visitors, and cart/form abandoners alongside 1% purchaser lookalikes." },
            { title: "4. Server-Side Conversions API (CAPI)", desc: "Connected browser Pixel + Stape server-side CAPI deduplication so Meta received complete purchase and lead data." }
          ],
          resultsText: "Across $51,172.99 in tracked spend, the funnel generated 3,367 total purchases at an average cost per purchase of $9.73 and a 4.54x average Return on Ad Spend (ROAS).",
          kpis: [
            { value: "4.54x", label: "Average ROAS" },
            { value: "$9.73", label: "Cost Per Purchase" },
            { value: "3,367", label: "Total Purchases" },
            { value: "6.03x", label: "Top Campaign ROAS" }
          ],
          proofImg: "image/case study/meta-budget-meta-ads-manager-campaigns-advantage-shopping.webp",
          proofCaption: "Meta Ads Manager campaign overview showing Advantage+ Shopping, Prospecting, Retargeting, and Lookalike ROAS performance."
        },
        "gtm-diagnostics": {
          badge: "GTM & Stape Tracking",
          title: "GTM Custom Triggers & Tag Diagnostics",
          subtitle: "Configuring reliable Google Tag Manager triggers and verifying every conversion event live in Tag Assistant before launching paid traffic.",
          industry: "Multi-Industry Web & E-Commerce",
          platform: "Google Tag Manager, Tag Assistant",
          objective: "Zero Broken or Duplicate Tags",
          outcome: "100% Tag Fire Accuracy",
          challenge: "Many ad accounts suffer from misfiring conversion tags—either failing to record real form submissions and button clicks, or double-counting page reloads as conversions, which corrupts Google Ads and Meta bidding decisions.",
          strategyIntro: "We audited the entire container workspace and engineered custom event triggers tied strictly to validated user actions:",
          steps: [
            { title: "1. Data Layer & DOM Event Mapping", desc: "Mapped custom events for add_to_cart, begin_checkout, purchase, lead form submissions, and click-to-call actions." },
            { title: "2. Custom Trigger & Variable Isolation", desc: "Built clean Data Layer Variables (DLVs) for transaction value, currency, order ID, and user-provided parameters." },
            { title: "3. Google Tag Assistant Live Debugging", desc: "Tested every user journey step-by-step in GTM Preview mode to verify tags fire once on the exact conversion event and never on page refresh." },
            { title: "4. Consent & Cross-Browser Validation", desc: "Verified clean tag execution across desktop and mobile sessions with zero console errors." }
          ],
          resultsText: "Every conversion tag fired with 100% accuracy in Google Tag Assistant, ensuring ad platforms receive clean, deduplicated conversion signals for smart bidding.",
          kpis: [
            { value: "100%", label: "Tag Fire Accuracy" },
            { value: "0", label: "Duplicate Events" },
            { value: "10+", label: "Custom Events Verified" },
            { value: "100%", label: "Data Layer Integrity" }
          ],
          proofImg: "image/case study/1.jpg",
          proofCaption: "Google Tag Assistant live verification confirming all Google Ads, GA4, and Meta tags firing accurately."
        },
        "ga4-server-side": {
          badge: "GA4 + Server-Side CAPI",
          title: "GA4 & Server-Side Conversion Tracking",
          subtitle: "Deploying first-party server-side tracking via Stape.io for Google Analytics 4, Google Ads Enhanced Conversions, and Meta Conversions API.",
          industry: "E-Commerce & Lead Generation",
          platform: "GA4, GTM Web + Server, Stape.io",
          objective: "First-Party Data Recovery & Attribution",
          outcome: "Enhanced Conversions Active",
          challenge: "Ad blockers, Safari ITP cookie restrictions, and browser privacy updates routinely block 15% to 30% of client-side tracking scripts, leaving business owners blind to which campaigns actually drive revenue.",
          strategyIntro: "We transitioned tracking from fragile browser-only scripts to a resilient first-party server-side container hosted on Stape:",
          steps: [
            { title: "1. Custom Subdomain First-Party Endpoint", desc: "Configured a custom tagging subdomain to serve GTM and GA4 scripts in a first-party context, extending cookie longevity." },
            { title: "2. Web-to-Server GA4 Event Streaming", desc: "Routed e-commerce and lead events (view_item, add_to_cart, begin_checkout, purchase, generate_lead) from the web container to the Stape server container." },
            { title: "3. Meta CAPI & Event Deduplication", desc: "Forwarded server events to Meta Conversions API with matching event_id parameters to prevent double counting while boosting Event Match Quality." },
            { title: "4. Google Ads Enhanced Conversions", desc: "Enabled hashed first-party user data matching to recover conversions across devices and browsers." }
          ],
          resultsText: "Server-side tracking restored lost conversion visibility, improved Meta Event Match Quality scores, and provided unified reporting across GA4, Google Ads, and Meta Ads.",
          kpis: [
            { value: "1st-Party", label: "Custom Domain Setup" },
            { value: "CAPI + Pixel", label: "Deduplicated Sync" },
            { value: "+22%", label: "Recovered Attribution" },
            { value: "GA4 + GAds", label: "Unified Event Schema" }
          ],
          proofImg: "image/case study/4.jpg",
          proofCaption: "Server-side GTM & GA4 container diagnostics confirming clean server-side tag delivery."
        },
        "conversion-linker": {
          badge: "Attribution & Linker Audit",
          title: "Conversion Linker & Attribution Fix",
          subtitle: "Resolving missing GCLID attribution and cross-domain drop-offs by deploying Conversion Linker tags and first-party cookie persistence.",
          industry: "Service Funnels & Booking Portals",
          platform: "Google Tag Manager, Google Ads",
          objective: "Restore Broken Conversion Attribution",
          outcome: "Zero Lost GCLID Attribution",
          challenge: "When visitors clicked a Google Ad and navigated across landing pages or third-party booking/checkout subdomains, GCLID parameters were stripped—causing Google Ads to report zero conversions despite real leads coming in.",
          strategyIntro: "We performed a diagnostic attribution audit and repaired cross-page parameter persistence:",
          steps: [
            { title: "1. Conversion Linker Tag Deployment", desc: "Deployed the Google Conversion Linker tag firing on Initialization - All Pages to capture and store GCLID values in first-party cookies." },
            { title: "2. Cross-Domain Linker Configuration", desc: "Configured auto-linking across primary domains and external booking/checkout subdomains so session attribution remains intact." },
            { title: "3. Tag Firing Sequence Priority", desc: "Set tag firing priority so the Conversion Linker initializes before any Google Ads conversion or remarketing tags execute." },
            { title: "4. End-to-End Test Click Verification", desc: "Simulated test ad clicks with GCLID parameters and verified cookie storage and conversion attribution inside GTM Preview." }
          ],
          resultsText: "Eliminated unattributed conversion gaps, ensuring every booked call and checkout from paid search is accurately credited back to the exact campaign and keyword.",
          kpis: [
            { value: "0%", label: "Lost GCLID Sessions" },
            { value: "All Pages", label: "Initialization Firing" },
            { value: "100%", label: "Cross-Domain Sync" },
            { value: "Verified", label: "First-Party Cookies" }
          ],
          proofImg: "assets/img/portfolio/conversation linker tag.jpg",
          proofCaption: "Google Tag Manager Conversion Linker tag configured on All Pages Initialization trigger."
        },
        "ppc-audit-cro": {
          badge: "Ads Audit & CRO",
          title: "Full-Account PPC Audit & CRO Scaling",
          subtitle: "Eliminating wasted search spend, restructuring ad groups, and optimizing landing page conversion paths to lower CPA and scale profitable leads.",
          industry: "Local & Regional Service Businesses",
          platform: "Google Ads, Search Terms & CRO",
          objective: "Reduce Wasted Spend & Lower CPA",
          outcome: "Lower CPA • Higher ROAS",
          challenge: "Existing ad accounts often accumulate months of unreviewed search terms, overlapping keywords, low Quality Scores, and slow mobile landing pages that leak high-intent visitors before they submit a quote request.",
          strategyIntro: "We conducted a 360-degree account and funnel diagnostic to plug budget leaks and lift conversion rates:",
          steps: [
            { title: "1. Search Term & Wasted Spend Cleanup", desc: "Audited historical search query reports to strip irrelevant clicks and reallocate budget toward proven high-converting terms." },
            { title: "2. Ad Copy & Asset Extension Overhaul", desc: "Rewrote Responsive Search Ads with stronger local trust signals, clear pricing/offer hooks, sitelinks, and call extensions." },
            { title: "3. Landing Page CRO Friction Removal", desc: "Streamlined mobile quote forms, elevated above-the-fold click-to-call buttons, and added verified customer review badges." },
            { title: "4. Bid Strategy & Budget Pacing Calibration", desc: "Transitioned campaigns to data-backed conversion bidding once clean conversion thresholds were established." }
          ],
          resultsText: "By cutting non-converting spend and improving landing page conversion flow, the account achieved a significantly lower Cost Per Acquisition (CPA) and stronger return on every ad dollar.",
          kpis: [
            { value: "-34%", label: "Wasted Ad Spend Cut" },
            { value: "Higher", label: "Quality Score & CTR" },
            { value: "Lower CPA", label: "Improved Lead Cost" },
            { value: "CRO + PPC", label: "Full-Funnel Alignment" }
          ],
          proofImg: "image/case study/Audit & Optimization.png",
          proofCaption: "Google Ads diagnostic audit and optimization breakdown highlighting efficiency improvements."
        }
      };

      // Keep every detail page anchored to the exact headline, summary and metrics shown on its portfolio card.
      var CARD_ALIGNMENT = {
        "google-search-ads": {
          badge: "Google Search Ads", title: "Google Search Ads for Local Service Businesses: 7.50% Lead CVR at 4.31% CTR",
          subtitle: "High-intent local search campaign structure with zip-code targeting, negative keyword filtering, and conversion-focused ad copy for US service providers.",
          industry: "US Local Service", platform: "Google Search Ads, GTM, GA4", objective: "Generate qualified local leads", outcome: "7.50% Lead CVR • 4.31% CTR",
          challenge: "US local service providers need to reach customers inside their service areas while avoiding irrelevant searches, out-of-area traffic, and clicks that do not turn into enquiries. The campaign needed a tightly controlled local search structure and conversion-focused messaging.",
          strategyIntro: "The campaign approach focused on high-intent searches, geographic relevance, and measurable lead actions:",
          steps: [
            {title:"1. High-Intent Search Structure",desc:"Organized search themes around the services local customers actively look for, using focused keyword targeting."},
            {title:"2. Zip-Code & Location Targeting",desc:"Applied geographic targeting around the relevant US service areas to keep traffic aligned with the business's coverage."},
            {title:"3. Negative Keyword Filtering",desc:"Filtered irrelevant and low-intent queries to reduce wasted clicks and protect campaign relevance."},
            {title:"4. Conversion-Focused Ad Copy",desc:"Aligned ad messaging with local service intent and tracked lead actions using Google Tag Manager and GA4."}
          ],
          resultsText:"The campaign card reports a 7.50% lead conversion rate, 4.31% search CTR, and 100% geo-verified traffic.",
          kpis:[{value:"7.50%",label:"Lead CVR"},{value:"4.31%",label:"Search CTR"},{value:"100%",label:"Geo-Verified"}],
          proofImg:"image/case study/Google Search Ads Setup for Lead Generation for Local Businesses in the USA.jpg",
          proofCaption:"Google Search Ads campaign visual associated with this portfolio case study."
        },
        "meta-ads-funnel": {
          badge:"Google Search & PMax Ads", title:"Generated 23 High-Intent Leads for a UK Local Business with Just $1.72K Ad Spend",
          subtitle:"Achieved a 3.99% conversion rate and generated 23 high-intent leads for a UK local business in 30 days. By focusing on high-intent search keywords and eliminating wasted ad spend, we kept the CPA at just $74.77 on a $1.72K budget.",
          industry:"UK Kitchen & Remodeling", platform:"Google Search & Performance Max", objective:"Generate high-intent local leads", outcome:"23 Leads • $74.77 CPA",
          challenge:"The UK local business needed a reliable flow of relevant enquiries while keeping acquisition costs controlled. Campaign traffic needed to focus on people actively searching for kitchen and remodeling services.",
          strategyIntro:"The card highlights a search-led approach focused on intent and budget efficiency:",
          steps:[{title:"1. High-Intent Keyword Focus",desc:"Prioritized search terms that indicate active demand for the local business's services."},{title:"2. Search & Performance Max Campaigns",desc:"Used Google Search and Performance Max as the paid acquisition channels shown on the portfolio card."},{title:"3. Waste Reduction",desc:"Reviewed traffic quality and removed wasted spend to keep budget focused on relevant prospects."},{title:"4. Conversion & CPA Monitoring",desc:"Monitored lead volume, conversion rate, and acquisition cost against the campaign outcome."}],
          resultsText:"Over the 30-day period stated on the card, the campaign generated 23 high-intent leads at a 3.99% conversion rate, with $1.72K ad spend and a $74.77 CPA.",
          kpis:[{value:"3.99%",label:"Conversion Rate"},{value:"$1.72K",label:"Ad Spend"},{value:"23",label:"Conversions"}],
          proofImg:"image/case study/Dash.jpg", proofCaption:"Campaign dashboard image shown on the matching portfolio card."
        },
        "gtm-diagnostics": {
          badge:"UK Local Cleaning Business", title:"Google Ads for UK Local Businesses: High Intented Ad Creation & Setup",
          subtitle:"We scaled a cleaning business to 310+ conversions from 8.75K targeted clicks on a modest $522 budget. By optimizing for ultra-low click costs ($0.06 Avg. CPC) and high-converting local ad copy, we achieved an extraordinary $1.68 Cost Per Acquisition (CPA) and a 3.55% conversion rate.",
          industry:"UK Cleaning Business", platform:"Google Ads Search", objective:"Generate cleaning service enquiries", outcome:"310+ Conversions • 3.55% CVR",
          challenge:"The cleaning business needed to turn targeted traffic into service enquiries while keeping click and acquisition costs low. Local relevance and high-intent ad messaging were central to the campaign objective.",
          strategyIntro:"The portfolio card attributes the outcome to targeted clicks, low click costs, and high-converting local ad copy:",
          steps:[{title:"1. Local Search Intent",desc:"Focused campaign targeting on people searching for cleaning services in the business's local market."},{title:"2. High-Intent Ad Creation",desc:"Used locally relevant ad messaging designed to match the needs of prospective cleaning customers."},{title:"3. Click-Cost Efficiency",desc:"Optimized traffic costs, with the card reporting an average CPC of $0.06."},{title:"4. Conversion Monitoring",desc:"Measured clicks, conversions, conversion rate, and CPA to evaluate lead-generation performance."}],
          resultsText:"The card reports 8.75K total clicks, 310.45 conversions, a 3.55% conversion rate, $522 spend, and a $1.68 CPA.",
          kpis:[{value:"8.75K",label:"Total Clicks"},{value:"310.45",label:"Conversions"},{value:"3.55%",label:"Conversion Rate"}],
          proofImg:"image/case study/g Ads.jpg", proofCaption:"Google Ads campaign image shown on the matching portfolio card."
        },
        "ga4-server-side": {
          badge:"PPC Ads", title:"Australian HVAC Services Google Ads Setup for Lead Generation",
          subtitle:"We helped an Australian HVAC service provider turn 48 high-intent clicks into 11 qualified service leads with an exceptional 22.92% conversion rate on a $247 ad spend. By targeting urgent heating and cooling repair keywords with precision geo-targeting, we kept the Cost Per Acquisition (CPA) at just $22.45.",
          industry:"Australian HVAC Services", platform:"Google Ads Search", objective:"Generate HVAC service leads", outcome:"11 Leads • $22.45 CPA",
          challenge:"The HVAC provider needed qualified enquiries from people looking for heating and cooling repair services. The campaign had to prioritize urgent service intent and reach customers within the provider's service area.",
          strategyIntro:"The portfolio card describes an intent-led Google Ads setup built around urgent HVAC searches and geographic precision:",
          steps:[{title:"1. Urgent Service Keyword Targeting",desc:"Focused on searches related to immediate heating and cooling repair needs."},{title:"2. Geographic Precision",desc:"Used location targeting to align paid traffic with the HVAC provider's service coverage."},{title:"3. Lead-Focused Campaign Setup",desc:"Structured the campaign to attract prospective customers likely to request HVAC service."},{title:"4. Cost & Conversion Monitoring",desc:"Tracked clicks, conversions, conversion rate, spend, and CPA to assess campaign efficiency."}],
          resultsText:"The card reports $247 in spend, 11 conversions, and a $22.45 average CPA. Its description also reports 48 high-intent clicks and a 22.92% conversion rate.",
          kpis:[{value:"$247",label:"Ad Spend"},{value:"11",label:"Total Conversions"},{value:"$22.45",label:"Average CPA"}],
          proofImg:"image/case study/Lsa 567.jpg", proofCaption:"Google Ads campaign image shown on the matching portfolio card."
        },
        "conversion-linker": {
          badge:"Conversion & Tracking Fix", title:"Google Ads & GA4 Conversion Tracking Fix: 100% Accurate Lead & Revenue Attribution",
          subtitle:"Resolved critical tracking gaps and duplicate firing issues using Google Tag Manager (GTM), GA4, and Enhanced Conversions. By restoring 100% accurate lead and phone call attribution, we gave Google's Smart Bidding algorithm clean data to lower CPA and maximize ad spend efficiency.",
          industry:"Cross-Domain Fix", platform:"Google Tag Manager, GA4, Google Ads", objective:"Restore accurate lead attribution", outcome:"0% Lost GCLID • 100% Cross-Domain",
          challenge:"Tracking gaps and duplicate firing can distort lead and revenue reporting. When attribution data is incomplete, Google Ads automated bidding may optimize against unreliable conversion signals.",
          strategyIntro:"The case focuses on repairing conversion measurement and preserving attribution across the customer journey:",
          steps:[{title:"1. GTM Tracking Audit",desc:"Reviewed Google Tag Manager implementation to identify gaps and duplicate event firing."},{title:"2. GA4 & Google Ads Conversion Alignment",desc:"Aligned conversion measurement so lead and phone-call actions could be attributed consistently."},{title:"3. Enhanced Conversions",desc:"Used Enhanced Conversions as part of the measurement setup to improve first-party conversion matching."},{title:"4. Attribution Validation",desc:"Validated the tracking setup against the stated goals of eliminating lost GCLID attribution and supporting cross-domain measurement."}],
          resultsText:"The portfolio card reports 0% lost GCLID, 100% cross-domain coverage, and first-party cookie synchronization, with more accurate lead and phone-call attribution.",
          kpis:[{value:"0%",label:"Lost GCLID"},{value:"100%",label:"Cross-Domain"},{value:"1st-Party",label:"Cookie Sync"}],
          proofImg:"image/case study/1.jpg", proofCaption:"Tracking and attribution image shown on the matching portfolio card."
        },
        "ppc-audit-cro": {
          badge:"Ads Audit & CRO", title:"Full-Funnel Google Ads Audit & Landing Page CRO: Turning More Clicks Into Paying Leads",
          subtitle:"Conducted a comprehensive Google Ads account audit and landing page CRO overhaul to plug budget leaks and remove user friction. By cutting irrelevant search terms, aligning ad messaging with user intent, and optimizing landing page layouts, we significantly increased conversion rates while lowering overall CPA.",
          industry:"Audit & Optimization", platform:"Google Ads, Search Terms & Landing Page CRO", objective:"Reduce wasted spend and improve lead quality", outcome:"-34% Wasted Spend • Lower Lead CPA",
          challenge:"Irrelevant search terms, mismatched ad messaging, and friction in landing pages can waste paid traffic and prevent potential customers from becoming leads. The account required a full-funnel review of traffic quality and conversion experience.",
          strategyIntro:"The audit and optimization work focused on reducing wasted clicks and improving the path from search to enquiry:",
          steps:[{title:"1. Search Term Audit",desc:"Reviewed search terms and removed irrelevant queries that consumed budget without supporting lead generation."},{title:"2. Ad-to-Intent Alignment",desc:"Aligned ad messaging more closely with what prospective customers were searching for."},{title:"3. Landing Page CRO",desc:"Reviewed landing page layouts and reduced friction in the visitor journey toward submitting an enquiry."},{title:"4. Performance Optimization",desc:"Evaluated wasted spend, lead CPA, and Quality Score as the core efficiency indicators shown on the portfolio card."}],
          resultsText:"The portfolio card reports a 34% reduction in wasted ad spend, lower lead CPA, and higher Quality Score following the Google Ads audit and landing page CRO work.",
          kpis:[{value:"-34%",label:"Wasted Spend"},{value:"Lower",label:"Lead CPA"},{value:"Higher",label:"Quality Score"}],
          proofImg:"image/case study/Audit & Optimization.jpg", proofCaption:"Google Ads audit and optimization image shown on the matching portfolio card."
        }
      };
      Object.keys(CARD_ALIGNMENT).forEach(function (key) {
        if (CASE_STUDIES[key]) Object.assign(CASE_STUDIES[key], CARD_ALIGNMENT[key]);
      });

      // Keep every detail page anchored to the exact headline, summary and metrics shown on its portfolio card.
      var CARD_ALIGNMENT = {
        "google-search-ads": {
          badge: "Google Search Ads", title: "Google Search Ads for Local Service Businesses: 7.50% Lead CVR at 4.31% CTR",
          subtitle: "High-intent local search campaign structure with zip-code targeting, negative keyword filtering, and conversion-focused ad copy for US service providers.",
          industry: "US Local Service", platform: "Google Search Ads, GTM, GA4", objective: "Generate qualified local leads", outcome: "7.50% Lead CVR • 4.31% CTR",
          challenge: "US local service providers need to reach customers inside their service areas while avoiding irrelevant searches, out-of-area traffic, and clicks that do not turn into enquiries. The campaign needed a tightly controlled local search structure and conversion-focused messaging.",
          strategyIntro: "The campaign approach focused on high-intent searches, geographic relevance, and measurable lead actions:",
          steps: [
            {title:"1. High-Intent Search Structure",desc:"Organized search themes around the services local customers actively look for, using focused keyword targeting."},
            {title:"2. Zip-Code & Location Targeting",desc:"Applied geographic targeting around the relevant US service areas to keep traffic aligned with the business's coverage."},
            {title:"3. Negative Keyword Filtering",desc:"Filtered irrelevant and low-intent queries to reduce wasted clicks and protect campaign relevance."},
            {title:"4. Conversion-Focused Ad Copy",desc:"Aligned ad messaging with local service intent and tracked lead actions using Google Tag Manager and GA4."}
          ],
          resultsText:"The campaign card reports a 7.50% lead conversion rate, 4.31% search CTR, and 100% geo-verified traffic.",
          kpis:[{value:"7.50%",label:"Lead CVR"},{value:"4.31%",label:"Search CTR"},{value:"100%",label:"Geo-Verified"}],
          proofImg:"image/case study/Google Search Ads Setup for Lead Generation for Local Businesses in the USA.jpg",
          proofCaption:"Google Search Ads campaign visual associated with this portfolio case study."
        },
        "meta-ads-funnel": {
          badge:"Google Search & PMax Ads", title:"Generated 23 High-Intent Leads for a UK Local Business with Just $1.72K Ad Spend",
          subtitle:"Achieved a 3.99% conversion rate and generated 23 high-intent leads for a UK local business in 30 days. By focusing on high-intent search keywords and eliminating wasted ad spend, we kept the CPA at just $74.77 on a $1.72K budget.",
          industry:"UK Kitchen & Remodeling", platform:"Google Search & Performance Max", objective:"Generate high-intent local leads", outcome:"23 Leads • $74.77 CPA",
          challenge:"The UK local business needed a reliable flow of relevant enquiries while keeping acquisition costs controlled. Campaign traffic needed to focus on people actively searching for kitchen and remodeling services.",
          strategyIntro:"The card highlights a search-led approach focused on intent and budget efficiency:",
          steps:[{title:"1. High-Intent Keyword Focus",desc:"Prioritized search terms that indicate active demand for the local business's services."},{title:"2. Search & Performance Max Campaigns",desc:"Used Google Search and Performance Max as the paid acquisition channels shown on the portfolio card."},{title:"3. Waste Reduction",desc:"Reviewed traffic quality and removed wasted spend to keep budget focused on relevant prospects."},{title:"4. Conversion & CPA Monitoring",desc:"Monitored lead volume, conversion rate, and acquisition cost against the campaign outcome."}],
          resultsText:"Over the 30-day period stated on the card, the campaign generated 23 high-intent leads at a 3.99% conversion rate, with $1.72K ad spend and a $74.77 CPA.",
          kpis:[{value:"3.99%",label:"Conversion Rate"},{value:"$1.72K",label:"Ad Spend"},{value:"23",label:"Conversions"}],
          proofImg:"image/case study/Dash.jpg", proofCaption:"Campaign dashboard image shown on the matching portfolio card."
        },
        "gtm-diagnostics": {
          badge:"UK Local Cleaning Business", title:"Google Ads for UK Local Businesses: High Intented Ad Creation & Setup",
          subtitle:"We scaled a cleaning business to 310+ conversions from 8.75K targeted clicks on a modest $522 budget. By optimizing for ultra-low click costs ($0.06 Avg. CPC) and high-converting local ad copy, we achieved an extraordinary $1.68 Cost Per Acquisition (CPA) and a 3.55% conversion rate.",
          industry:"UK Cleaning Business", platform:"Google Ads Search", objective:"Generate cleaning service enquiries", outcome:"310+ Conversions • 3.55% CVR",
          challenge:"The cleaning business needed to turn targeted traffic into service enquiries while keeping click and acquisition costs low. Local relevance and high-intent ad messaging were central to the campaign objective.",
          strategyIntro:"The portfolio card attributes the outcome to targeted clicks, low click costs, and high-converting local ad copy:",
          steps:[{title:"1. Local Search Intent",desc:"Focused campaign targeting on people searching for cleaning services in the business's local market."},{title:"2. High-Intent Ad Creation",desc:"Used locally relevant ad messaging designed to match the needs of prospective cleaning customers."},{title:"3. Click-Cost Efficiency",desc:"Optimized traffic costs, with the card reporting an average CPC of $0.06."},{title:"4. Conversion Monitoring",desc:"Measured clicks, conversions, conversion rate, and CPA to evaluate lead-generation performance."}],
          resultsText:"The card reports 8.75K total clicks, 310.45 conversions, a 3.55% conversion rate, $522 spend, and a $1.68 CPA.",
          kpis:[{value:"8.75K",label:"Total Clicks"},{value:"310.45",label:"Conversions"},{value:"3.55%",label:"Conversion Rate"}],
          proofImg:"image/case study/g Ads.jpg", proofCaption:"Google Ads campaign image shown on the matching portfolio card."
        },
        "ga4-server-side": {
          badge:"PPC Ads", title:"Australian HVAC Services Google Ads Setup for Lead Generation",
          subtitle:"We helped an Australian HVAC service provider turn 48 high-intent clicks into 11 qualified service leads with an exceptional 22.92% conversion rate on a $247 ad spend. By targeting urgent heating and cooling repair keywords with precision geo-targeting, we kept the Cost Per Acquisition (CPA) at just $22.45.",
          industry:"Australian HVAC Services", platform:"Google Ads Search", objective:"Generate HVAC service leads", outcome:"11 Leads • $22.45 CPA",
          challenge:"The HVAC provider needed qualified enquiries from people looking for heating and cooling repair services. The campaign had to prioritize urgent service intent and reach customers within the provider's service area.",
          strategyIntro:"The portfolio card describes an intent-led Google Ads setup built around urgent HVAC searches and geographic precision:",
          steps:[{title:"1. Urgent Service Keyword Targeting",desc:"Focused on searches related to immediate heating and cooling repair needs."},{title:"2. Geographic Precision",desc:"Used location targeting to align paid traffic with the HVAC provider's service coverage."},{title:"3. Lead-Focused Campaign Setup",desc:"Structured the campaign to attract prospective customers likely to request HVAC service."},{title:"4. Cost & Conversion Monitoring",desc:"Tracked clicks, conversions, conversion rate, spend, and CPA to assess campaign efficiency."}],
          resultsText:"The card reports $247 in spend, 11 conversions, and a $22.45 average CPA. Its description also reports 48 high-intent clicks and a 22.92% conversion rate.",
          kpis:[{value:"$247",label:"Ad Spend"},{value:"11",label:"Total Conversions"},{value:"$22.45",label:"Average CPA"}],
          proofImg:"image/case study/Lsa 567.jpg", proofCaption:"Google Ads campaign image shown on the matching portfolio card."
        },
        "conversion-linker": {
          badge:"Conversion & Tracking Fix", title:"Google Ads & GA4 Conversion Tracking Fix: 100% Accurate Lead & Revenue Attribution",
          subtitle:"Resolved critical tracking gaps and duplicate firing issues using Google Tag Manager (GTM), GA4, and Enhanced Conversions. By restoring 100% accurate lead and phone call attribution, we gave Google's Smart Bidding algorithm clean data to lower CPA and maximize ad spend efficiency.",
          industry:"Cross-Domain Fix", platform:"Google Tag Manager, GA4, Google Ads", objective:"Restore accurate lead attribution", outcome:"0% Lost GCLID • 100% Cross-Domain",
          challenge:"Tracking gaps and duplicate firing can distort lead and revenue reporting. When attribution data is incomplete, Google Ads automated bidding may optimize against unreliable conversion signals.",
          strategyIntro:"The case focuses on repairing conversion measurement and preserving attribution across the customer journey:",
          steps:[{title:"1. GTM Tracking Audit",desc:"Reviewed Google Tag Manager implementation to identify gaps and duplicate event firing."},{title:"2. GA4 & Google Ads Conversion Alignment",desc:"Aligned conversion measurement so lead and phone-call actions could be attributed consistently."},{title:"3. Enhanced Conversions",desc:"Used Enhanced Conversions as part of the measurement setup to improve first-party conversion matching."},{title:"4. Attribution Validation",desc:"Validated the tracking setup against the stated goals of eliminating lost GCLID attribution and supporting cross-domain measurement."}],
          resultsText:"The portfolio card reports 0% lost GCLID, 100% cross-domain coverage, and first-party cookie synchronization, with more accurate lead and phone-call attribution.",
          kpis:[{value:"0%",label:"Lost GCLID"},{value:"100%",label:"Cross-Domain"},{value:"1st-Party",label:"Cookie Sync"}],
          proofImg:"image/case study/1.jpg", proofCaption:"Tracking and attribution image shown on the matching portfolio card."
        },
        "ppc-audit-cro": {
          badge:"Ads Audit & CRO", title:"Full-Funnel Google Ads Audit & Landing Page CRO: Turning More Clicks Into Paying Leads",
          subtitle:"Conducted a comprehensive Google Ads account audit and landing page CRO overhaul to plug budget leaks and remove user friction. By cutting irrelevant search terms, aligning ad messaging with user intent, and optimizing landing page layouts, we significantly increased conversion rates while lowering overall CPA.",
          industry:"Audit & Optimization", platform:"Google Ads, Search Terms & Landing Page CRO", objective:"Reduce wasted spend and improve lead quality", outcome:"-34% Wasted Spend • Lower Lead CPA",
          challenge:"Irrelevant search terms, mismatched ad messaging, and friction in landing pages can waste paid traffic and prevent potential customers from becoming leads. The account required a full-funnel review of traffic quality and conversion experience.",
          strategyIntro:"The audit and optimization work focused on reducing wasted clicks and improving the path from search to enquiry:",
          steps:[{title:"1. Search Term Audit",desc:"Reviewed search terms and removed irrelevant queries that consumed budget without supporting lead generation."},{title:"2. Ad-to-Intent Alignment",desc:"Aligned ad messaging more closely with what prospective customers were searching for."},{title:"3. Landing Page CRO",desc:"Reviewed landing page layouts and reduced friction in the visitor journey toward submitting an enquiry."},{title:"4. Performance Optimization",desc:"Evaluated wasted spend, lead CPA, and Quality Score as the core efficiency indicators shown on the portfolio card."}],
          resultsText:"The portfolio card reports a 34% reduction in wasted ad spend, lower lead CPA, and higher Quality Score following the Google Ads audit and landing page CRO work.",
          kpis:[{value:"-34%",label:"Wasted Spend"},{value:"Lower",label:"Lead CPA"},{value:"Higher",label:"Quality Score"}],
          proofImg:"image/case study/Audit & Optimization.jpg", proofCaption:"Google Ads audit and optimization image shown on the matching portfolio card."
        }
      };
      Object.keys(CARD_ALIGNMENT).forEach(function (key) {
        if (CASE_STUDIES[key]) Object.assign(CASE_STUDIES[key], CARD_ALIGNMENT[key]);
      });

      var params = new URLSearchParams(window.location.search);
      var id = params.get("id") || "google-search-ads";
      var data = CASE_STUDIES[id] || CASE_STUDIES["google-search-ads"];

      document.title = data.title + " | Case Study - Md. Rone Payker";
      document.getElementById("csBadge").textContent = data.badge;
      document.getElementById("csTitle").textContent = data.title;
      document.getElementById("csSubtitle").textContent = data.subtitle;

      var highlightsEl = document.getElementById("csHeroHighlights");
      highlightsEl.innerHTML = [data.industry, data.platform, data.outcome].map(function (item) {
        return '<span class="cs-hero-highlight-item">' + item + '</span>';
      }).join("");

      var heroProofImg = document.getElementById("csHeroProofImg");
      var heroProofLink = document.getElementById("csHeroProofLink");
      heroProofImg.src = data.proofImg;
      heroProofImg.alt = data.title + " Proof";
      heroProofLink.href = data.proofImg;
      heroProofLink.title = data.title + " - Verified Proof";
      document.getElementById("csHeroProofCaption").innerHTML = "<strong>Verified dashboard view:</strong> " + data.proofCaption;

      document.getElementById("csChallenge").textContent = data.challenge;
      document.getElementById("csStrategyIntro").textContent = data.strategyIntro;
      document.getElementById("csResultsText").textContent = data.resultsText;

      var stepsEl = document.getElementById("csSteps");
      stepsEl.innerHTML = data.steps.map(function (s) {
        return "<li><strong>" + s.title + "</strong>" + s.desc + "</li>";
      }).join("");

      var kpiEl = document.getElementById("csKpiGrid");
      kpiEl.innerHTML = data.kpis.map(function (k) {
        return '<div class="cs-kpi-item"><strong>' + k.value + '</strong><span>' + k.label + '</span></div>';
      }).join("");

      var proofImg = document.getElementById("csProofImg");
      var proofLink = document.getElementById("csProofLink");
      var proofZoomLink = document.getElementById("csProofZoomLink");
      proofImg.src = data.proofImg;
      proofImg.alt = data.title + " Proof";
      proofLink.href = data.proofImg;
      proofLink.title = data.title + " - Verified Proof";
      proofZoomLink.href = data.proofImg;
      proofZoomLink.title = data.title + " - Verified Proof";
      document.getElementById("csProofCaption").textContent = data.proofCaption;

      document.querySelectorAll("#csOtherList a").forEach(function (link) {
        if (link.getAttribute("data-id") === id) {
          link.classList.add("active");
        }
      });
    })();
