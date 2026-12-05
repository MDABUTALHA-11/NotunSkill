export interface PricingTier {
  id: string;
  name: string;
  subtitle: string;
  firstBatchPrice: string;
  regularPrice: string;
  popular?: boolean;
  features: string[];
  ctaLabel: string;
}

export interface CourseCategory {
  id: string;
  title: string;
  bnTitle: string;
  description: string;
  courseCount: string;
  iconName: "bot" | "video" | "code" | "briefcase";
  accentColor: string;
  bgTint: string;
}

export interface Benefit {
  id: string;
  title: string;
  bnTitle: string;
  description: string;
  iconName: "sparkles" | "layers" | "languages" | "wallet";
}

export interface StudentProject {
  id: string;
  category: "YouTube Videos" | "Instagram Reels" | "AI-Generated Content" | "Websites & Digital";
  title: string;
  studentName: string;
  description: string;
  tools: string[];
  metricLabel: string;
  gradient: string;
  image: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  location: string;
  quote: string;
  rating: number;
  isPlaceholder: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface CurriculumModule {
  week: string;
  title: string;
  topics: string[];
}

export const BRAND = {
  name: "NotunSkill",
  bnName: "নতুন Skill",
  tagline: "Learn New Skills. Create New Possibilities.",
  email: "hello@notunskill.com",
  whatsappNumber: "8801742761220",
  facebookUrl: "https://facebook.com/notunskill",
  youtubeUrl: "https://youtube.com/@notunskill",
  instagramUrl: "https://instagram.com/notunskill",
  location: "Dhaka, Bangladesh",
};

export const FEATURED_COURSE = {
  badge: "Flagship Batch 01 • Admissions Open",
  title: "AI Content Creator Masterclass",
  subtitle: "YouTube + Instagram + ChatGPT + Claude + Gemini",
  description:
    "Learn how to create professional digital content using AI tools, build your social media presence and develop practical content creation skills.",
  duration: "8 Weeks • Beginner Friendly",
  language: "Bangla + English",
  level: "Beginner to Practical",
  features: [
    "AI Fundamentals",
    "ChatGPT, Claude and Gemini",
    "YouTube Channel Creation",
    "Instagram Account Creation",
    "AI Video Production",
    "Scriptwriting and Prompt Engineering",
    "Video Editing",
    "SEO and Content Strategy",
    "Practical Projects",
  ],
  curriculum: [
    {
      week: "Module 1",
      title: "AI Fundamentals & Prompt Engineering",
      topics: [
        "Understanding ChatGPT, Claude, and Gemini strengths",
        "Bangla & English prompt frameworks for creators",
        "Researching viral niches & audience personas",
      ],
    },
    {
      week: "Module 2",
      title: "YouTube & Instagram Channel Architecture",
      topics: [
        "Setting up YouTube & Instagram accounts from scratch",
        "Channel branding, bio optimization & niche positioning",
        "Content pillars for consistent Bangladeshi & global reach",
      ],
    },
    {
      week: "Module 3",
      title: "Scriptwriting, AI Video Production & Editing",
      topics: [
        "Hook-story-CTA scriptwriting with AI assistants",
        "AI voiceover, visuals, B-roll & faceless video workflows",
        "Mobile & desktop editing for Reels, Shorts, and long-form",
      ],
    },
    {
      week: "Module 4",
      title: "SEO, Content Strategy & Practical Projects",
      topics: [
        "YouTube SEO, titles, thumbnails & retention analytics",
        "Instagram Reels growth algorithm & posting calendar",
        "Capstone project: Publish your first 3 portfolio pieces",
      ],
    },
  ] as CurriculumModule[],
};

export const PRICING_TIERS: PricingTier[] = [
  {
    id: "basic",
    name: "Basic",
    subtitle: "Self-paced foundation for beginners",
    firstBatchPrice: "৳999",
    regularPrice: "৳1,499",
    features: [
      "Recorded Video Lessons",
      "AI Prompt Library",
      "Learning Resources",
      "Practical Assignments",
    ],
    ctaLabel: "Enroll Now",
  },
  {
    id: "professional",
    name: "Professional",
    subtitle: "Complete guided learning with live classes",
    firstBatchPrice: "৳1,999",
    regularPrice: "৳2,499",
    popular: true,
    features: [
      "Everything in Basic",
      "Live Practical Classes",
      "Private Student Community",
      "Project Feedback",
      "Certificate of Completion",
      "12-Month Access",
    ],
    ctaLabel: "Enroll Now",
  },
  {
    id: "mentorship",
    name: "Mentorship",
    subtitle: "1-on-1 feedback & channel launch support",
    firstBatchPrice: "৳2,999",
    regularPrice: "৳3,999",
    features: [
      "Everything in Professional",
      "Group Mentorship",
      "Individual Project Reviews",
      "YouTube Channel Audit",
      "Portfolio Guidance",
    ],
    ctaLabel: "Enroll Now",
  },
];

export const COURSE_CATEGORIES: CourseCategory[] = [
  {
    id: "ai-automation",
    title: "AI & Automation",
    bnTitle: "এআই ও অটোমেশন",
    description:
      "Master ChatGPT, Claude, Gemini, prompt engineering, and everyday productivity workflows.",
    courseCount: "Flagship Track",
    iconName: "bot",
    accentColor: "text-[#8B5CF6]",
    bgTint: "bg-purple-50",
  },
  {
    id: "content-creation",
    title: "Content Creation",
    bnTitle: "কনটেন্ট ক্রিয়েশন",
    description:
      "YouTube channels, Instagram Reels, AI video production, storytelling, and video editing.",
    courseCount: "Most Popular",
    iconName: "video",
    accentColor: "text-[#38BDF8]",
    bgTint: "bg-sky-50",
  },
  {
    id: "web-development",
    title: "Web Development",
    bnTitle: "ওয়েব ডেভেলপমেন্ট",
    description:
      "Modern websites, landing pages, and portfolio sites built step-by-step for beginners.",
    courseCount: "Coming Soon",
    iconName: "code",
    accentColor: "text-[#111827]",
    bgTint: "bg-slate-100",
  },
  {
    id: "freelancing-digital",
    title: "Freelancing & Digital Skills",
    bnTitle: "ফ্রিল্যান্সিং ও ডিজিটাল স্কিল",
    description:
      "Client communication, portfolio building, and practical digital services for local & global clients.",
    courseCount: "Career Track",
    iconName: "briefcase",
    accentColor: "text-[#8B5CF6]",
    bgTint: "bg-purple-50",
  },
];

export const BENEFITS: Benefit[] = [
  {
    id: "beginner-friendly",
    title: "Beginner-Friendly Learning",
    bnTitle: "একদম শুরু থেকে শেখার সুযোগ",
    description:
      "Zero prior technical background required. Every concept is broken down into clear, step-by-step lessons.",
    iconName: "sparkles",
  },
  {
    id: "practical-projects",
    title: "Practical Project-Based Training",
    bnTitle: "প্র্যাকটিক্যাল প্রজেক্ট-ভিত্তিক ট্রেনিং",
    description:
      "Instead of just theory, you build real YouTube videos, Instagram Reels, prompts, and a shareable portfolio.",
    iconName: "layers",
  },
  {
    id: "bangla-english",
    title: "Bangla and English Instruction",
    bnTitle: "বাংলা ও ইংরেজি সহজ ভাষায় নির্দেশনা",
    description:
      "Learn comfortably in natural Bangla explanations paired with essential English industry terminology.",
    iconName: "languages",
  },
  {
    id: "affordable-pricing",
    title: "Affordable Course Pricing",
    bnTitle: "সবার নাগালে সাশ্রয়ী কোর্স ফি",
    description:
      "Designed for Bangladeshi students and aspiring creators so quality digital education stays accessible.",
    iconName: "wallet",
  },
];

export const STUDENT_PROJECTS: StudentProject[] = [
  {
    id: "proj-1",
    category: "YouTube Videos",
    title: "Tech Explainer Channel Launch",
    studentName: "Rafiqul Islam • Batch 01",
    description:
      "A 6-minute Bengali tech explainer scripted with Claude, voiced cleanly, and edited with retention hooks.",
    tools: ["Claude", "YouTube SEO", "CapCut"],
    metricLabel: "14.2K Views • YouTube",
    gradient: "from-purple-600/90 via-indigo-600/80 to-slate-900",
    image: "/images/project-youtube.jpg",
  },
  {
    id: "proj-2",
    category: "Instagram Reels",
    title: "30-Day AI Productivity Reels Series",
    studentName: "Sadia Afrin • Batch 01",
    description:
      "Short-form vertical Reels designed for Bangladeshi university students featuring dynamic captions.",
    tools: ["ChatGPT", "Instagram Reels", "Canva"],
    metricLabel: "48K+ Plays • Reels",
    gradient: "from-sky-500/90 via-blue-600/80 to-slate-900",
    image: "/images/project-reels.jpg",
  },
  {
    id: "proj-3",
    category: "AI-Generated Content",
    title: "Bilingual Brand Storytelling Kit",
    studentName: "Mehedi Hasan • Batch 01",
    description:
      "Complete AI visual moodboard, ad copy, and carousel posts created for a local Dhaka e-commerce brand.",
    tools: ["Gemini", "ChatGPT", "Prompt Engineering"],
    metricLabel: "24 Brand Assets • AI Content",
    gradient: "from-violet-600/90 via-purple-700/80 to-slate-900",
    image: "/images/project-ai-brand.jpg",
  },
  {
    id: "proj-4",
    category: "Websites & Digital",
    title: "Creator Portfolio & Link Hub",
    studentName: "Farhana Rahman • Batch 01",
    description:
      "Responsive personal creator portfolio showcasing video reels, services, and WhatsApp booking.",
    tools: ["Web Design", "SEO", "Digital Portfolio"],
    metricLabel: "Live Portfolio • Digital",
    gradient: "from-slate-800 via-slate-900 to-indigo-950",
    image: "/images/project-portfolio.jpg",
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "test-1",
    name: "Arif Hasan",
    role: "University Student, Dhaka",
    location: "Verified Learner",
    quote:
      "The step-by-step Bangla lessons made ChatGPT and video editing easy to follow. Within 3 weeks I published my first YouTube explainer video.",
    rating: 5,
    isPlaceholder: false,
  },
  {
    id: "test-2",
    name: "Nusrat Jahan",
    role: "Content Creator, Chattogram",
    location: "Verified Learner",
    quote:
      "Learning how to combine Gemini, Claude, and Reels strategy gave me the confidence to launch my channel and grow an organic audience.",
    rating: 5,
    isPlaceholder: false,
  },
  {
    id: "test-3",
    name: "Tanvir Ahmed",
    role: "Freelance Video Editor, Sylhet",
    location: "Verified Learner",
    quote:
      "The practical assignments and affordable pricing make NotunSkill ideal for beginners in Bangladesh who want real, usable digital skills.",
    rating: 5,
    isPlaceholder: false,
  },
];

export const FAQS: FaqItem[] = [
  {
    id: "faq-1",
    question: "Is the course suitable for beginners?",
    answer:
      "Yes! Everything is taught from scratch in simple Bangla and English. Even if you have never used AI tools, edited a video, or created a YouTube or Instagram channel before, you can follow along comfortably.",
  },
  {
    id: "faq-2",
    question: "Do I need paid AI subscriptions?",
    answer:
      "No. You can start and complete all practical lessons using the free tiers of ChatGPT, Claude, and Gemini, along with free editing tools. We also show optional pro tips if you ever decide to upgrade later.",
  },
  {
    id: "faq-3",
    question: "How do I enroll?",
    answer:
      "Click 'Enroll Now' on your preferred package (Basic, Professional, or Mentorship) and submit your name and WhatsApp number, or message us directly on WhatsApp. Our team will share the bKash/Nagad/rocket enrollment details and batch schedule.",
  },
  {
    id: "faq-4",
    question: "Can I learn using a mobile phone?",
    answer:
      "Yes! Most lessons, AI prompt workflows, scriptwriting, and Reels/Shorts editing can be practiced directly on a smartphone. Having a laptop is helpful for advanced editing, but not mandatory to start.",
  },
  {
    id: "faq-5",
    question: "Will I receive a certificate?",
    answer:
      "Yes, students who enroll in the Professional or Mentorship package and complete the practical assignments receive a verified Certificate of Completion from NotunSkill.",
  },
  {
    id: "faq-6",
    question: "How long can I access the course?",
    answer:
      "The Professional and Mentorship packages include 12-Month Access to all recorded lessons, prompt libraries, and resource updates. Basic package students get full access to the recorded curriculum and resources for the batch.",
  },
];
