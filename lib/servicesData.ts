import type { FaqItem } from "@/components/FaqAccordion";
import type { ServiceItem } from "./siteConfig";

export interface ServiceDetailData {
  slug: string;
  title: string;
  iconName: ServiceItem["iconName"];
  tagline: string;
  heroDescription: string;
  metaTitle: string;
  metaDescription: string;
  overviewTitle: string;
  overviewParagraphs: string[];
  overviewHighlights: string[];
  offeringsTitle: string;
  offeringsSubtitle: string;
  offerings: {
    title: string;
    description: string;
  }[];
  benefits: {
    title: string;
    description: string;
  }[];
  workflow: {
    step: string;
    title: string;
    description: string;
  }[];
  faqs: FaqItem[];
}

export const servicesDetailMap: Record<string, ServiceDetailData> = {
  "medical-billing": {
    slug: "medical-billing",
    title: "Medical Billing",
    iconName: "FileHeart",
    tagline: "Accurate Claims, Faster Reimbursements & Reduced Denials",
    heroDescription:
      "Streamline your healthcare revenue cycle with end-to-end claims submission, proactive denial management, AR follow-up, payment posting, and coding support—backed by strict data confidentiality practices.",
    metaTitle: "Medical Billing Services | Revenue Cycle & AR Follow-Up",
    metaDescription:
      "End-to-end medical billing services by Universal Infotech: claims submission, denial management, AR follow-up, payment posting, and coding support.",
    overviewTitle:
      "End-to-End Revenue Cycle Support for Busy Practices & Billing Partners",
    overviewParagraphs: [
      "Unresolved denials, coding mismatches, and aging accounts receivable quietly drain practice cash flow. Universal Infotech provides a dedicated billing team that works directly inside your existing practice management or EHR environment.",
      "Every engagement is governed by strict data confidentiality practices, NDA-backed access controls, and multi-tier quality checks so your clinical team can focus on patient care while claims move cleanly toward reimbursement.",
    ],
    overviewHighlights: [
      "Daily charge entry & clean claim scrubbing prior to submission",
      "Systematic payer follow-up on 30/60/90+ day AR buckets",
      "Strict data confidentiality practices & role-restricted workstations",
      "Transparent weekly aging, collection, and denial trend summaries",
    ],
    offeringsTitle: "Comprehensive Medical Billing Capabilities",
    offeringsSubtitle:
      "Modular or full-cycle revenue cycle workflows tailored to single clinics, multi-specialty groups, and healthcare billing companies.",
    offerings: [
      {
        title: "Claims Submission & Scrubbing",
        description:
          "Accurate demographic verification, charge capture, and pre-submission scrubbing to minimize avoidable front-end rejections.",
      },
      {
        title: "Denial Management & Appeals",
        description:
          "Root-cause analysis of payer denials, timely correction of claim errors, and structured appeal submissions with supporting documentation.",
      },
      {
        title: "Accounts Receivable (AR) Follow-Up",
        description:
          "Persistent tracking and payer outreach on unpaid and underpaid claims across 30, 60, 90, and 120+ day aging categories.",
      },
      {
        title: "ERA / EOB Payment Posting",
        description:
          "Prompt reconciliation of electronic remittance advice and paper EOBs, including patient responsibility and secondary claim triggers.",
      },
      {
        title: "Medical Coding Support",
        description:
          "Careful review and alignment of CPT, ICD-10, and HCPCS codes with clinical documentation to support clean claim accuracy.",
      },
      {
        title: "Eligibility & Prior Authorization Checks",
        description:
          "Pre-visit coverage verification and benefit checks that reduce surprise coverage denials before appointments take place.",
      },
    ],
    benefits: [
      {
        title: "Shorter Reimbursement Cycles",
        description:
          "Daily claim submission and rapid rejection turnaround help accelerate cash collection.",
      },
      {
        title: "Lower Administrative Burden",
        description:
          "Free your front-desk and clinical staff from hours of payer hold times and manual posting.",
      },
      {
        title: "Clear Financial Visibility",
        description:
          "Structured weekly dashboards highlight payer bottlenecks, denial reasons, and collection velocity.",
      },
      {
        title: "Confidentiality-First Operations",
        description:
          "Access-controlled workflows and strict confidentiality protocols protect patient and practice records.",
      },
    ],
    workflow: [
      {
        step: "01",
        title: "Workflow & Aging Audit",
        description:
          "We review your specialty mix, EHR/PM software, and current AR aging buckets to map priority recovery areas.",
      },
      {
        step: "02",
        title: "Secure Onboarding & SOPs",
        description:
          "Role-based access, NDA protocols, and payer-specific billing guidelines are configured cleanly.",
      },
      {
        step: "03",
        title: "Daily Billing & AR Execution",
        description:
          "Charges are scrubbed, claims transmitted daily, payments posted, and denials worked systematically.",
      },
      {
        step: "04",
        title: "Weekly Reporting & Optimization",
        description:
          "You receive clear collection metrics and proactive recommendations to prevent recurring payer denials.",
      },
    ],
    faqs: [
      {
        question: "Which practice management or EHR systems can your team work with?",
        answer:
          "Our specialists adapt rapidly to leading cloud-based and server-hosted EHR and practice management platforms via secure VPN or role-restricted remote access.",
      },
      {
        question: "How do you safeguard patient billing information?",
        answer:
          "We follow strict data confidentiality practices, NDA-bound staffing, encrypted remote connections, and least-privilege user permissions without local storage of sensitive records.",
      },
      {
        question: "Can we outsource only AR follow-up and denial management?",
        answer:
          "Yes. You can engage us for full-cycle billing or specific bottlenecks such as aging AR cleanup, denial appeals, or daily payment posting.",
      },
    ],
  },

  "digital-marketing": {
    slug: "digital-marketing",
    title: "Digital Marketing",
    iconName: "TrendingUp",
    tagline: "Data-Driven SEO, Paid Ads & Brand Growth That Converts",
    heroDescription:
      "Attract qualified traffic, lower acquisition costs, and build lasting brand authority with full-funnel SEO, social media marketing, Google & Meta ads, content strategy, and branding.",
    metaTitle: "Digital Marketing Services | SEO, Paid Ads & Social Media",
    metaDescription:
      "Grow traffic and qualified leads with Universal Infotech's SEO, Google & Meta ads, social media marketing, content, and branding services.",
    overviewTitle:
      "Full-Funnel Digital Growth Engineered Around Qualified Pipeline",
    overviewParagraphs: [
      "Vanity impressions do not grow revenue—qualified intent does. Universal Infotech combines technical search optimization, disciplined paid media management, and conversion-focused creative so every marketing dollar works harder.",
      "From local service businesses to B2B SaaS and e-commerce brands, our strategists align messaging, landing page experience, and analytics tracking into one transparent growth engine.",
    ],
    overviewHighlights: [
      "Technical, on-page, and authority-building SEO roadmaps",
      "ROI-tracked Google Search, Shopping, and Meta ad campaigns",
      "Consistent social media calendars and brand storytelling",
      "Monthly attribution reporting tied to leads and conversions",
    ],
    offeringsTitle: "Digital Marketing Services We Deliver",
    offeringsSubtitle:
      "Integrated organic and paid channels designed to capture demand and strengthen your brand across search and social.",
    offerings: [
      {
        title: "Search Engine Optimization (SEO)",
        description:
          "Technical site audits, keyword architecture, on-page optimization, and authoritative content designed for sustainable organic rankings.",
      },
      {
        title: "Google & Meta Paid Advertising",
        description:
          "High-intent search campaigns, retargeting funnels, and Meta lead/conversion ads backed by continuous A/B testing and bid tuning.",
      },
      {
        title: "Social Media Marketing",
        description:
          "Platform-native content calendars, community engagement, and executive/brand positioning across LinkedIn, Instagram, and Facebook.",
      },
      {
        title: "Content Strategy & Copywriting",
        description:
          "Persuasive landing pages, SEO blog hubs, email sequences, and case studies crafted to educate buyers and drive action.",
      },
      {
        title: "Brand Identity & Messaging",
        description:
          "Cohesive visual guidelines, value-proposition clarity, and ad creative systems that stand out in crowded markets.",
      },
      {
        title: "Conversion & Analytics Tracking",
        description:
          "Clean GA4, Tag Manager, and pixel attribution setup so you see exact cost-per-lead and campaign ROI.",
      },
    ],
    benefits: [
      {
        title: "Predictable Lead Generation",
        description:
          "Balanced organic SEO momentum paired with immediate paid search and social pipeline.",
      },
      {
        title: "Transparent Ad Spend Efficiency",
        description:
          "Continuous negative-keyword pruning and creative iteration reduce wasted budget.",
      },
      {
        title: "Consistent Brand Voice",
        description:
          "Unified messaging across your website, social profiles, and paid ad creative.",
      },
      {
        title: "Actionable Monthly Insights",
        description:
          "Plain-English performance reports focused on leads, bookings, and acquisition cost.",
      },
    ],
    workflow: [
      {
        step: "01",
        title: "Audit & Market Research",
        description:
          "We benchmark your website, search rankings, ad accounts, and top competitors.",
      },
      {
        step: "02",
        title: "Channel & Funnel Strategy",
        description:
          "We map keyword targets, audience segments, campaign budgets, and landing page improvements.",
      },
      {
        step: "03",
        title: "Launch & Creative Execution",
        description:
          "Campaigns, SEO updates, and social content roll out with verified conversion tracking.",
      },
      {
        step: "04",
        title: "Test, Optimize & Scale",
        description:
          "Weekly optimization shifts budget toward winning creatives, keywords, and audiences.",
      },
    ],
    faqs: [
      {
        question: "How long does SEO take to show meaningful results?",
        answer:
          "Technical fixes and on-page improvements often improve crawl health within weeks, while compounding organic keyword gains typically build over 3 to 6 months depending on competition.",
      },
      {
        question: "Do we keep ownership of our Google and Meta ad accounts?",
        answer:
          "Always. You retain 100% ownership and billing control over your ad accounts, analytics properties, and creative assets.",
      },
      {
        question: "Can you pair digital marketing with a website redesign?",
        answer:
          "Yes—our digital marketing and web development teams frequently collaborate to build fast, high-converting landing pages for paid and organic campaigns.",
      },
    ],
  },

  "web-development": {
    slug: "web-development",
    title: "Web Development",
    iconName: "Code2",
    tagline: "Fast, Responsive & Scalable Web Experiences",
    heroDescription:
      "Build credibility and convert more visitors with custom business websites, high-performing e-commerce stores, tailored web applications, and proactive ongoing maintenance.",
    metaTitle: "Web Development Services | Business Sites, E-Commerce & Web Apps",
    metaDescription:
      "Modern Next.js, React, and e-commerce web development by Universal Infotech—built for speed, accessibility, SEO, and long-term reliability.",
    overviewTitle:
      "Modern Engineering Crafted for Speed, Clarity & Business Growth",
    overviewParagraphs: [
      "Your website is often your buyer's first impression of your operational standards. Universal Infotech builds responsive, SEO-ready websites and custom web applications using modern frameworks like Next.js, React, and TypeScript.",
      "Every build prioritizes clean architecture, Core Web Vitals performance, mobile-first usability, and straightforward content maintainability—followed by dependable post-launch support.",
    ],
    overviewHighlights: [
      "Mobile-first responsive design with modern UI/UX standards",
      "Performance-tuned Next.js & TypeScript architecture",
      "Clean semantic HTML, technical SEO & accessibility built in",
      "Proactive security updates, backups & maintenance retainers",
    ],
    offeringsTitle: "Web Development Solutions",
    offeringsSubtitle:
      "From crisp corporate websites to interactive customer portals and online storefronts.",
    offerings: [
      {
        title: "Custom Business Websites",
        description:
          "Conversion-focused corporate sites engineered to showcase your brand, services, and trust signals with ultra-fast page loads.",
      },
      {
        title: "E-Commerce Storefronts",
        description:
          "Intuitive product catalogs, streamlined checkout flows, payment gateway integrations, and mobile-optimized shopping journeys.",
      },
      {
        title: "Custom Web Applications",
        description:
          "Tailored client portals, internal workflow dashboards, booking engines, and API integrations built around your exact processes.",
      },
      {
        title: "UI/UX Modernization & Redesign",
        description:
          "Transform dated, slow websites into crisp, accessible digital experiences without losing hard-earned SEO equity.",
      },
      {
        title: "API & Third-Party Integrations",
        description:
          "Seamless connections with CRMs, payment processors, analytics tools, and automated lead-routing pipelines.",
      },
      {
        title: "Ongoing Website Maintenance",
        description:
          "Scheduled backups, uptime monitoring, dependency patching, speed optimization, and rapid content updates.",
      },
    ],
    benefits: [
      {
        title: "Built for Core Web Vitals",
        description:
          "Optimized assets, lazy loading, and clean code deliver snappy load times on mobile and desktop.",
      },
      {
        title: "Search-Ready Foundation",
        description:
          "Structured metadata, semantic headings, sitemaps, and clean URLs help search engines index your site effectively.",
      },
      {
        title: "Scalable Codebase",
        description:
          "Modular TypeScript components make future feature additions fast and predictable.",
      },
      {
        title: "Dependable Post-Launch Care",
        description:
          "Our engineering team stays on hand for enhancements, monitoring, and long-term maintenance.",
      },
    ],
    workflow: [
      {
        step: "01",
        title: "Discovery & Architecture",
        description:
          "We clarify user journeys, sitemap structure, integrations, and technical requirements.",
      },
      {
        step: "02",
        title: "UI/UX Design & Prototype",
        description:
          "Interactive layouts and brand styling ensure clarity across desktop, tablet, and mobile.",
      },
      {
        step: "03",
        title: "Agile Development & QA",
        description:
          "Clean frontend/backend implementation tested across browsers, screen sizes, and accessibility checks.",
      },
      {
        step: "04",
        title: "Launch & Ongoing Care",
        description:
          "Zero-downtime deployment, analytics verification, and continuous maintenance support.",
      },
    ],
    faqs: [
      {
        question: "What technology stack do you use for new web projects?",
        answer:
          "We specialize in modern React, Next.js, TypeScript, and Tailwind CSS, as well as tailored CMS and e-commerce integrations depending on your team's workflow.",
      },
      {
        question: "Will our website be mobile-friendly and SEO-ready?",
        answer:
          "Yes. Every site is designed mobile-first and ships with semantic markup, clean meta tags, Open Graph support, and performance optimization.",
      },
      {
        question: "Do you provide support after the website goes live?",
        answer:
          "Yes, we offer flexible monthly maintenance plans covering monitoring, security updates, backups, and ongoing feature enhancements.",
      },
    ],
  },

  "data-entry": {
    slug: "data-entry",
    title: "Data Entry",
    iconName: "Database",
    tagline: "99.9% Verified Accuracy for Your Back-Office Operations",
    heroDescription:
      "Keep your CRMs, product catalogs, and business records spotless with scalable online/offline data entry, data cleaning, structured document processing, and dependable back-office support.",
    metaTitle: "Data Entry & Back-Office Support Services | Data Cleaning",
    metaDescription:
      "Accurate online/offline data entry, data cleaning, document processing, and back-office support by Universal Infotech.",
    overviewTitle:
      "Clean, Structured & Confidential Data Operations at Scale",
    overviewParagraphs: [
      "Inaccurate or disorganized records slow down sales teams, distort reporting, and frustrate customers. Universal Infotech provides dedicated back-office specialists trained in rapid, verification-backed data workflows.",
      "Whether you need one-time database cleansing or daily document and catalog processing, we combine disciplined two-pass quality checks with strict data confidentiality practices.",
    ],
    overviewHighlights: [
      "Two-pass QA verification for high record accuracy",
      "Flexible online, offline, spreadsheet & CRM workflows",
      "Strict data confidentiality practices & NDA-backed handling",
      "Scalable capacity for seasonal surges or recurring daily batches",
    ],
    offeringsTitle: "Data & Back-Office Capabilities",
    offeringsSubtitle:
      "Reliable execution across structured and unstructured business information.",
    offerings: [
      {
        title: "Online & Offline Data Entry",
        description:
          "Accurate entry from PDFs, scanned forms, invoices, web portals, and spreadsheets into your target CRM, ERP, or database.",
      },
      {
        title: "Data Cleaning & Deduplication",
        description:
          "Standardize formatting, remove duplicate entries, validate missing fields, and enrich fragmented customer or vendor lists.",
      },
      {
        title: "Document Processing & Digitization",
        description:
          "Convert physical or scanned records, receipts, applications, and contracts into searchable, structured digital formats.",
      },
      {
        title: "E-Commerce Catalog Management",
        description:
          "Upload and maintain SKUs, product attributes, specifications, pricing updates, and category tags across online marketplaces.",
      },
      {
        title: "CRM & Database Administration",
        description:
          "Ongoing hygiene, contact updates, pipeline tagging, and structured list segmentation for sales and marketing teams.",
      },
      {
        title: "Back-Office Support Operations",
        description:
          "Order verification, vendor onboarding paperwork, spreadsheet reporting, and routine administrative workflows.",
      },
    ],
    benefits: [
      {
        title: "Multi-Stage Quality Checks",
        description:
          "Dual verification and validation rules catch typos and formatting discrepancies early.",
      },
      {
        title: "Predictable Turnaround Times",
        description:
          "Dedicated shift coverage ensures overnight batches are ready before your morning starts.",
      },
      {
        title: "Zero Hiring Overhead",
        description:
          "Scale capacity up or down effortlessly without recruiting, training, or software setup delays.",
      },
      {
        title: "Confidential File Handling",
        description:
          "Encrypted file exchanges and restricted access keep sensitive business documents protected.",
      },
    ],
    workflow: [
      {
        step: "01",
        title: "Sample Assessment & Mapping",
        description:
          "We review sample source files, target schemas, and validation rules to establish clear accuracy benchmarks.",
      },
      {
        step: "02",
        title: "Pilot Batch Calibration",
        description:
          "A small pilot batch confirms formatting standards, edge-case handling, and delivery cadence.",
      },
      {
        step: "03",
        title: "Production & Dual QA",
        description:
          "Specialists process records in structured queues followed by independent verification checks.",
      },
      {
        step: "04",
        title: "Secure Delivery & Audit Logs",
        description:
          "Clean files or direct system updates are delivered on schedule with batch completion summaries.",
      },
    ],
    faqs: [
      {
        question: "How do you ensure high accuracy on large data volumes?",
        answer:
          "We use structured validation templates, formatting rules, and a two-tier review process where a QA lead audits completed batches against source records.",
      },
      {
        question: "What file formats and systems can you work with?",
        answer:
          "We work seamlessly with CSV, Excel, Google Sheets, JSON, PDFs, cloud CRMs, e-commerce backends, and custom web portals.",
      },
      {
        question: "Can we start with a paid or sample pilot batch?",
        answer:
          "Yes. We recommend starting with a defined sample batch so you can verify turnaround speed, formatting precision, and communication firsthand.",
      },
    ],
  },

  telecalling: {
    slug: "telecalling",
    title: "Telecalling",
    iconName: "Headset",
    tagline: "Professional Voice Outreach, Support & Appointment Setting",
    heroDescription:
      "Turn conversations into loyal customers with trained outbound and inbound telecalling teams specializing in lead generation, responsive customer support, and calendar-ready appointment setting.",
    metaTitle: "Telecalling & Voice BPO Services | Lead Gen & Customer Support",
    metaDescription:
      "Dedicated outbound/inbound telecalling, B2B/B2C lead generation, appointment setting, and customer support by Universal Infotech.",
    overviewTitle:
      "Clear, Courteous & Results-Focused Voice Representation for Your Brand",
    overviewParagraphs: [
      "Every phone conversation shapes how prospects and customers view your company. Universal Infotech trains dedicated voice specialists who represent your brand with clarity, empathy, and product fluency.",
      "From qualifying inbound inquiries within minutes to booking high-intent sales appointments and handling post-sale support, our telecalling desks integrate directly with your CRM and calendar tools.",
    ],
    overviewHighlights: [
      "Clear English & multilingual calling specialists aligned to your hours",
      "Structured call scripts tailored around natural conversation",
      "Real-time CRM disposition logging & calendar scheduling",
      "Call quality monitoring, coaching & daily conversion summaries",
    ],
    offeringsTitle: "Inbound & Outbound Voice Services",
    offeringsSubtitle:
      "Flexible voice desks tailored for sales acceleration, customer retention, and seamless scheduling.",
    offerings: [
      {
        title: "Outbound Lead Generation",
        description:
          "Targeted prospect outreach, decision-maker qualification, and warm handoffs to help your sales closers focus on ready buyers.",
      },
      {
        title: "Appointment Setting",
        description:
          "Direct calendar booking, confirmation reminders, and reschedule management that reduce no-shows and keep sales calendars full.",
      },
      {
        title: "Inbound Customer Support",
        description:
          "Courteous handling of product questions, order status checks, service requests, and ticket escalation.",
      },
      {
        title: "Lead Follow-Up & Reactivation",
        description:
          "Prompt callbacks on web form inquiries and structured outreach to re-engage dormant quotes or past customers.",
      },
      {
        title: "Customer Feedback & Surveys",
        description:
          "Post-service satisfaction calls and structured NPS/feedback gathering to uncover retention insights.",
      },
      {
        title: "Event & Webinar Confirmations",
        description:
          "Registration verification and reminder calling that boost live attendance for demos, clinics, and corporate events.",
      },
    ],
    benefits: [
      {
        title: "Faster Speed-to-Lead",
        description:
          "Dedicated agents follow up on fresh leads quickly while buyer interest is highest.",
      },
      {
        title: "Full CRM Transparency",
        description:
          "Every call outcome, note, and follow-up task is logged neatly inside your CRM.",
      },
      {
        title: "Consistent Call Quality",
        description:
          "Supervisor call reviews and script calibration keep tone and accuracy sharp.",
      },
      {
        title: "Time-Zone Coverage",
        description:
          "Shifts aligned to US, UK, UAE, and Australian calling windows—or 24/7 inbound coverage.",
      },
    ],
    workflow: [
      {
        step: "01",
        title: "Script & Persona Alignment",
        description:
          "We learn your offer, objection handling nuances, qualification criteria, and brand tone.",
      },
      {
        step: "02",
        title: "Agent Training & Dialer Setup",
        description:
          "Dedicated callers complete mock role-plays and integrate with your CRM and VoIP tools.",
      },
      {
        step: "03",
        title: "Live Calling & QA Monitoring",
        description:
          "Daily outbound/inbound shifts run with real-time coaching and disposition tracking.",
      },
      {
        step: "04",
        title: "KPI Reviews & Refinement",
        description:
          "Weekly reviews analyze connect rates, qualified appointments, and script improvements.",
      },
    ],
    faqs: [
      {
        question: "Do callers follow rigid scripts or natural conversation guides?",
        answer:
          "We build structured conversation frameworks with clear qualification checkpoints and objection responses so calls sound natural, helpful, and on-brand.",
      },
      {
        question: "Can your telecalling team update our existing CRM directly?",
        answer:
          "Yes. Our agents log call dispositions, notes, and scheduled appointments directly inside your CRM or shared pipeline tool.",
      },
      {
        question: "How small of a team can we start with?",
        answer:
          "You can start with a single dedicated full-time or part-time caller and expand smoothly once metrics are validated.",
      },
    ],
  },
};
