export interface ServiceItem {
  slug: string;
  title: string;
  shortTitle: string;
  href: string;
  tagline: string;
  shortDescription: string;
  iconName:
    | "FileHeart"
    | "TrendingUp"
    | "Code2"
    | "Database"
    | "Headset";
}

export interface NavLink {
  label: string;
  href: string;
  hasDropdown?: boolean;
}

export interface StatItem {
  label: string;
  value: number;
  suffix: string;
  sublabel: string;
}

export const siteConfig = {
  company: {
    name: "Universal Infotech",
    shortName: "Universal Infotech",
    tagline: "Your Trusted Global Partner for IT & Business Solutions",
    description:
      "Universal Infotech delivers reliable IT engineering and business process outsourcing services—from medical billing and digital marketing to web development, data entry, and omnichannel telecalling.",
    logoPath: "/logo.png",
    foundedYear: 2016,
  },
  contact: {
    phone: "+91 7550302033",
    phoneHref: "tel:+917550302033",
    whatsappNumber: "917550302033",
    whatsappMessage:
      "Hello Universal Infotech! I would like to discuss IT & BPO services for my business.",
    email: "universalinfotechofficial@gmail.com",
    emailHref: "mailto:universalinfotechofficial@gmail.com",
    supportEmail: "hruniversalinfotech@gmail.com",
    address: {
      line1: "L101, Near SBI, Perumalpuram, Vasantha Nager, Tirunelveli, Tamil Nadu 627007",
      city: "Tirunelveli",
      state: "Tamil Nadu",
      postalCode: "627007",
      country: "India",
      full: "L101, Near SBI, Perumalpuram, Vasantha Nager, Tirunelveli, Tamil Nadu 627007, India",
    },
    businessHours: "24/7 Global Operations & Client Support",
  },
  socials: [
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com",
      handle: "universal-infotech",
    },
    {
      name: "X (Twitter)",
      href: "https://x.com",
      handle: "@universalinfo",
    },
    {
      name: "Facebook",
      href: "https://www.facebook.com",
      handle: "UniversalInfotech",
    },
    {
      name: "Instagram",
      href: "https://www.instagram.com",
      handle: "@universalinfotech",
    },
  ],
  navLinks: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/#services", hasDropdown: true },
    { label: "Industries", href: "/#industries" },
    { label: "Why Us", href: "/#why-us" },
    { label: "Contact", href: "/contact" },
  ] as NavLink[],
  services: [
    {
      slug: "medical-billing",
      title: "Medical Billing",
      shortTitle: "Medical Billing",
      href: "/services/medical-billing",
      tagline: "Accurate Claims, Faster Reimbursements",
      shortDescription:
        "End-to-end claims submission, denial management, AR follow-up, payment posting, and coding support built around strict data confidentiality practices.",
      iconName: "FileHeart",
    },
    {
      slug: "digital-marketing",
      title: "Digital Marketing",
      shortTitle: "Digital Marketing",
      href: "/services/digital-marketing",
      tagline: "Measurable Growth Across Search & Social",
      shortDescription:
        "ROI-driven SEO, social media marketing, Google & Meta ad campaigns, conversion-focused content, and cohesive brand positioning.",
      iconName: "TrendingUp",
    },
    {
      slug: "web-development",
      title: "Web Development",
      shortTitle: "Web Development",
      href: "/services/web-development",
      tagline: "Modern, Fast & Scalable Digital Platforms",
      shortDescription:
        "Custom business websites, high-converting e-commerce storefronts, tailored web applications, and proactive long-term maintenance.",
      iconName: "Code2",
    },
    {
      slug: "data-entry",
      title: "Data Entry",
      shortTitle: "Data Entry",
      href: "/services/data-entry",
      tagline: "Precision Back-Office Data Operations",
      shortDescription:
        "High-accuracy online and offline data entry, multi-pass data cleaning, structured document processing, and dependable back-office support.",
      iconName: "Database",
    },
    {
      slug: "telecalling",
      title: "Telecalling",
      shortTitle: "Telecalling",
      href: "/services/telecalling",
      tagline: "Human-First Customer & Sales Conversations",
      shortDescription:
        "Dedicated outbound and inbound calling teams for qualified lead generation, responsive customer support, and reliable appointment setting.",
      iconName: "Headset",
    },
  ] as ServiceItem[],
  stats: [
    {
      label: "Happy Clients",
      value: 350,
      suffix: "+",
      sublabel: "Across US, UK, UAE & Australia",
    },
    {
      label: "Projects Completed",
      value: 1400,
      suffix: "+",
      sublabel: "Delivered on schedule",
    },
    {
      label: "Team Members",
      value: 120,
      suffix: "+",
      sublabel: "Domain & tech specialists",
    },
    {
      label: "Years of Experience",
      value: 10,
      suffix: "+",
      sublabel: "Consistent operational excellence",
    },
  ] as StatItem[],
  confidentialityNote:
    "We follow strict data confidentiality practices, role-based access controls, and NDA-backed workflows across every client engagement.",
};
