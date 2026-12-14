import type { Lang } from "@/context/LanguageContext";

export const UI_COPY: Record<
  Lang,
  {
    nav: {
      home: string;
      courses: string;
      about: string;
      contact: string;
      login: string;
      explore: string;
    };
    hero: {
      pill: string;
      headingPrefix: string;
      headingHighlight: string;
      headingMid: string;
      headingFuture: string;
      headingSuffix: string;
      subtitle: string;
      description: string;
      exploreBtn: string;
      joinBtn: string;
      trust1: string;
      trust2: string;
      trust3: string;
      badge1Title: string;
      badge1Sub: string;
      badge2Title: string;
      badge2Sub: string;
    };
    featured: {
      eyebrow: string;
      title: string;
      subtitle: string;
      courseTitle: string;
      courseSubtitle: string;
      courseDesc: string;
      duration: string;
      language: string;
      level: string;
      viewDetails: string;
      seePricing: string;
      whatYouLearn: string;
      detailsHeading: string;
      detailsSub: string;
      enrollBatch: string;
      resourcesHeading: string;
      resourcesSub: string;
      videoHeading: string;
      planHeading: string;
      offerLabel: string;
      offerPrice: string;
      downloadPlan: string;
      enrollNow: string;
      features: string[];
      curriculum: { week: string; title: string; topics: string[] }[];
    };
    pricing: {
      eyebrow: string;
      title: string;
      subtitle: string;
      popular: string;
      firstBatch: string;
      regular: string;
      enrollBtn: string;
      tiers: {
        id: string;
        name: string;
        subtitle: string;
        firstBatchPrice: string;
        regularPrice: string;
        popular?: boolean;
        features: string[];
      }[];
    };
    categories: {
      eyebrow: string;
      title: string;
      subtitle: string;
      exploreTrack: string;
      items: {
        id: string;
        title: string;
        subTitle: string;
        description: string;
        badge: string;
      }[];
    };
    about: {
      eyebrow: string;
      titlePrefix: string;
      titleBrand: string;
      p1: string;
      p2: string;
      benefits: {
        id: string;
        title: string;
        subTitle: string;
        description: string;
      }[];
    };
    projects: {
      eyebrow: string;
      title: string;
      subtitle: string;
      note: string;
      items: {
        id: string;
        category: string;
        title: string;
        description: string;
        metricLabel: string;
      }[];
    };
    testimonials: {
      eyebrow: string;
      title: string;
      subtitle: string;
      items: {
        id: string;
        name: string;
        role: string;
        badge: string;
        quote: string;
      }[];
    };
    faq: {
      eyebrow: string;
      title: string;
      subtitle: string;
      items: { id: string; question: string; answer: string }[];
    };
    contact: {
      eyebrow: string;
      title: string;
      subtitle: string;
      emailLabel: string;
      whatsappLabel: string;
      whatsappValue: string;
      whatsappBtn: string;
      fbLabel: string;
      location: string;
      nameLabel: string;
      namePlaceholder: string;
      contactLabel: string;
      contactPlaceholder: string;
      msgLabel: string;
      msgPlaceholder: string;
      sendBtn: string;
      sentTitle: string;
      sentDesc: string;
      sendAnother: string;
    };
    footer: {
      desc: string;
      quickLinks: string;
      categories: string;
      supportLegal: string;
      privacy: string;
      terms: string;
      whatsappHelp: string;
      rights: string;
      madeIn: string;
    };
  }
> = {
  en: {
    nav: {
      home: "Home",
      courses: "All Courses",
      about: "About Us",
      contact: "Contact",
      login: "Student Login",
      explore: "Explore Courses",
    },
    hero: {
      pill: "Learn New Skills. Create New Possibilities.",
      headingPrefix: "নতুন ",
      headingHighlight: "Skill",
      headingMid: " শিখুন, নিজের ",
      headingFuture: "Future",
      headingSuffix: " তৈরি করুন।",
      subtitle:
        "Learn AI, Content Creation and Digital Skills to build your future.",
      description:
        "ChatGPT, Claude এবং Gemini ব্যবহার করে শিখুন AI-powered content creation, YouTube, Instagram এবং আরও অনেক practical digital skill.",
      exploreBtn: "Explore Courses",
      joinBtn: "Join Now",
      trust1: "Bangla + English Instruction",
      trust2: "Beginner-Friendly",
      trust3: "Practical Projects",
      badge1Title: "ChatGPT • Claude • Gemini",
      badge1Sub: "Hands-on AI Workflows",
      badge2Title: "First Batch Open",
      badge2Sub: "Starting at ৳999",
    },
    featured: {
      eyebrow: "Featured Masterclass",
      title: "Start With Our Flagship Course",
      subtitle:
        "Designed for Bangladeshi students, beginners, and creators to master practical AI and content workflows.",
      courseTitle: "AI Content Creator Masterclass",
      courseSubtitle: "YouTube + Instagram + ChatGPT + Claude + Gemini",
      courseDesc:
        "Learn how to create professional digital content using AI tools, build your social media presence and develop practical content creation skills.",
      duration: "8 Weeks • Beginner Friendly",
      language: "Bangla + English",
      level: "Beginner to Practical",
      viewDetails: "View Course Details",
      seePricing: "See Pricing Plans",
      whatYouLearn: "What You Will Learn",
      detailsHeading: "Course Details & Curriculum Breakdown",
      detailsSub:
        "4 structured modules taking you from AI basics to publishing real YouTube & Instagram content.",
      enrollBatch: "Enroll in Batch 01",
      resourcesHeading: "Course Preview & Study Plan",
      resourcesSub:
        "Watch the course video and download the complete 7-day learning plan.",
      videoHeading: "Course Preview Video",
      planHeading: "1:1 Claude & Gemini AI Video Course Plan",
      offerLabel: "Special Offer",
      offerPrice: "Tk 500",
      downloadPlan: "Download PDF",
      enrollNow: "Enroll via WhatsApp",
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
      ],
    },
    pricing: {
      eyebrow: "First Batch Special Offer",
      title: "Simple, Affordable Pricing",
      subtitle:
        "Choose the learning experience that fits your goals. Special First Batch pricing available for early learners.",
      popular: "Most Popular",
      firstBatch: "First Batch",
      regular: "Regular",
      enrollBtn: "Enroll Now",
      tiers: [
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
        },
      ],
    },
    categories: {
      eyebrow: "Learning Tracks",
      title: "Course Categories",
      subtitle:
        "Future-ready skill tracks built around what Bangladeshi learners need to grow online.",
      exploreTrack: "Explore Track →",
      items: [
        {
          id: "ai-automation",
          title: "AI & Automation",
          subTitle: "এআই ও অটোমেশন",
          description:
            "Master ChatGPT, Claude, Gemini, prompt engineering, and everyday productivity workflows.",
          badge: "Flagship Track",
        },
        {
          id: "content-creation",
          title: "Content Creation",
          subTitle: "কনটেন্ট ক্রিয়েশন",
          description:
            "YouTube channels, Instagram Reels, AI video production, storytelling, and video editing.",
          badge: "Most Popular",
        },
        {
          id: "web-development",
          title: "Web Development",
          subTitle: "ওয়েব ডেভেলপমেন্ট",
          description:
            "Modern websites, landing pages, and portfolio sites built step-by-step for beginners.",
          badge: "Coming Soon",
        },
        {
          id: "freelancing-digital",
          title: "Freelancing & Digital Skills",
          subTitle: "ফ্রিল্যান্সিং ও ডিজিটাল স্কিল",
          description:
            "Client communication, portfolio building, and practical digital services for local & global clients.",
          badge: "Career Track",
        },
      ],
    },
    about: {
      eyebrow: "About NotunSkill • নতুন Skill",
      titlePrefix: "Why Choose ",
      titleBrand: "NotunSkill",
      p1: "NotunSkill is built for Bangladeshi students, beginners, freelancers, and aspiring content creators who want practical, job-ready and creator-ready digital skills without overwhelming jargon or high fees.",
      p2: "আমাদের লক্ষ্য হলো সহজ বাংলা ও ইংরেজিতে হাতে-কলমে AI, Content Creation এবং Digital Skill শেখানো—যাতে যে কেউ শূন্য থেকে শুরু করে নিজের ক্যারিয়ার বা ক্রিয়েটর জার্নি শুরু করতে পারে।",
      benefits: [
        {
          id: "beginner-friendly",
          title: "Beginner-Friendly Learning",
          subTitle: "একদম শুরু থেকে শেখার সুযোগ",
          description:
            "Zero prior technical background required. Every concept is broken down into clear, step-by-step lessons.",
        },
        {
          id: "practical-projects",
          title: "Practical Project-Based Training",
          subTitle: "প্র্যাকটিক্যাল প্রজেক্ট-ভিত্তিক ট্রেনিং",
          description:
            "Instead of just theory, you build real YouTube videos, Instagram Reels, prompts, and a shareable portfolio.",
        },
        {
          id: "bangla-english",
          title: "Bangla and English Instruction",
          subTitle: "বাংলা ও ইংরেজি সহজ ভাষায় নির্দেশনা",
          description:
            "Learn comfortably in natural Bangla explanations paired with essential English industry terminology.",
        },
        {
          id: "affordable-pricing",
          title: "Affordable Course Pricing",
          subTitle: "সবার নাগালে সাশ্রয়ী কোর্স ফি",
          description:
            "Designed for Bangladeshi students and aspiring creators so quality digital education stays accessible.",
        },
      ],
    },
    projects: {
      eyebrow: "Student Projects Showcase",
      title: "What You Will Build at NotunSkill",
      subtitle:
        "Real project previews showing the YouTube videos, Instagram Reels, AI content, and digital portfolios students create.",
      note: "Batch 01 • Verified Student Showcase",
      items: [
        {
          id: "proj-1",
          category: "YouTube Videos",
          title: "Tech Explainer Channel Launch",
          description:
            "A 6-minute Bengali tech explainer scripted with Claude, voiced cleanly, and edited with retention hooks.",
          metricLabel: "14.2K Views • YouTube",
        },
        {
          id: "proj-2",
          category: "Instagram Reels",
          title: "30-Day AI Productivity Reels Series",
          description:
            "Short-form vertical Reels designed for Bangladeshi university students featuring dynamic captions.",
          metricLabel: "48K+ Plays • Reels",
        },
        {
          id: "proj-3",
          category: "AI-Generated Content",
          title: "Bilingual Brand Storytelling Kit",
          description:
            "Complete AI visual moodboard, ad copy, and carousel posts created for a local Dhaka e-commerce brand.",
          metricLabel: "24 Brand Assets • AI Content",
        },
        {
          id: "proj-4",
          category: "Websites & Digital",
          title: "Creator Portfolio & Link Hub",
          description:
            "Responsive personal creator portfolio showcasing video reels, services, and WhatsApp booking.",
          metricLabel: "Live Portfolio • Digital",
        },
      ],
    },
    testimonials: {
      eyebrow: "Student Voices",
      title: "Student Testimonials",
      subtitle:
        "Hear how Bangladeshi students, beginners, and creators are building practical digital skills with NotunSkill.",
      items: [
        {
          id: "test-1",
          name: "Arif Hasan",
          role: "University Student, Dhaka",
          badge: "Batch 01 Learner",
          quote:
            "The step-by-step Bangla lessons made ChatGPT and video editing easy to follow. Within three weeks I scripted and published my first YouTube explainer video.",
        },
        {
          id: "test-2",
          name: "Nusrat Jahan",
          role: "Content Creator, Chattogram",
          badge: "Batch 01 Learner",
          quote:
            "Learning how to combine Gemini, Claude, and Reels strategy gave me the confidence to launch my channel and grow an organic audience.",
        },
        {
          id: "test-3",
          name: "Tanvir Ahmed",
          role: "Freelance Video Editor, Sylhet",
          badge: "Batch 01 Learner",
          quote:
            "The practical assignments and affordable pricing make NotunSkill ideal for beginners in Bangladesh who want real, usable digital skills.",
        },
      ],
    },
    faq: {
      eyebrow: "Got Questions?",
      title: "Frequently Asked Questions",
      subtitle: "Everything beginners ask before joining NotunSkill.",
      items: [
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
      ],
    },
    contact: {
      eyebrow: "Get In Touch",
      title: "Contact NotunSkill",
      subtitle:
        "Have questions about Batch 01, course curriculum, or enrollment? Reach out anytime—our team is happy to help.",
      emailLabel: "Email Us",
      whatsappLabel: "WhatsApp Support",
      whatsappValue: "Chat on WhatsApp",
      whatsappBtn: "Message",
      fbLabel: "Facebook Page",
      location: "Serving learners across Bangladesh",
      nameLabel: "Full Name",
      namePlaceholder: "Your name",
      contactLabel: "Email or WhatsApp",
      contactPlaceholder: "you@example.com or 017XXXXXXXX",
      msgLabel: "Your Message",
      msgPlaceholder:
        "Ask about AI Content Creator Masterclass, class schedule, or enrollment...",
      sendBtn: "Send Message",
      sentTitle: "Message Received!",
      sentDesc:
        "Thank you for contacting NotunSkill. Our student support team will get back to you shortly. For faster help, feel free to message us on WhatsApp.",
      sendAnother: "Send Another Message",
    },
    footer: {
      desc: "NotunSkill (নতুন Skill) is a Bangladeshi online learning platform helping students, beginners, freelancers, and creators build practical AI and digital skills.",
      quickLinks: "Quick Links",
      categories: "Course Categories",
      supportLegal: "Support & Legal",
      privacy: "Privacy Policy",
      terms: "Terms and Conditions",
      whatsappHelp: "WhatsApp Helpdesk",
      rights: "© 2026 NotunSkill (নতুন Skill). All rights reserved.",
      madeIn: "Made for learners in Bangladesh 🇧🇩",
    },
  },
  bn: {
    nav: {
      home: "হোম",
      courses: "সকল কোর্স",
      about: "আমাদের সম্পর্কে",
      contact: "যোগাযোগ",
      login: "স্টুডেন্ট লগইন",
      explore: "কোর্স দেখুন",
    },
    hero: {
      pill: "নতুন Skill শিখুন। নতুন সম্ভাবনা তৈরি করুন।",
      headingPrefix: "নতুন ",
      headingHighlight: "Skill",
      headingMid: " শিখুন, নিজের ",
      headingFuture: "Future",
      headingSuffix: " তৈরি করুন।",
      subtitle:
        "ভবিষ্যৎ গড়তে শিখুন AI, কনটেন্ট ক্রিয়েশন এবং প্র্যাকটিক্যাল ডিজিটাল স্কিল।",
      description:
        "ChatGPT, Claude এবং Gemini ব্যবহার করে শিখুন AI-powered content creation, YouTube, Instagram এবং আরও অনেক practical digital skill.",
      exploreBtn: "কোর্স দেখুন",
      joinBtn: "এখনই জয়েন করুন",
      trust1: "বাংলা + ইংরেজি সহজ ভাষা",
      trust2: "একদম নতুনদের জন্য",
      trust3: "প্র্যাকটিক্যাল প্রজেক্ট",
      badge1Title: "ChatGPT • Claude • Gemini",
      badge1Sub: "হাতে-কলমে AI ওয়ার্কফ্লো",
      badge2Title: "প্রথম ব্যাচে ভর্তি চলছে",
      badge2Sub: "শুরু মাত্র ৳৯৯৯ থেকে",
    },
    featured: {
      eyebrow: "ফিচার্ড মাস্টারক্লাস",
      title: "আমাদের ফ্ল্যাগশিপ কোর্স দিয়ে শুরু করুন",
      subtitle:
        "বাংলাদেশি শিক্ষার্থী, বিগিনার এবং ক্রিয়েটরদের জন্য প্র্যাকটিক্যাল AI ও কনটেন্ট ক্রিয়েশন শেখার পূর্ণাঙ্গ গাইড।",
      courseTitle: "AI Content Creator Masterclass",
      courseSubtitle: "YouTube + Instagram + ChatGPT + Claude + Gemini",
      courseDesc:
        "AI টুলস ব্যবহার করে প্রফেশনাল ডিজিটাল কনটেন্ট তৈরি করা, সোশ্যাল মিডিয়া প্রেজেন্স গড়া এবং বাস্তব কনটেন্ট ক্রিয়েশন স্কিল ডেভেলপ করা শিখুন।",
      duration: "৮ সপ্তাহ • বিগিনার ফ্রেন্ডলি",
      language: "বাংলা + ইংরেজি",
      level: "শূন্য থেকে প্র্যাকটিক্যাল",
      viewDetails: "কোর্সের বিস্তারিত দেখুন",
      seePricing: "প্রাইসিং প্ল্যান দেখুন",
      whatYouLearn: "এই কোর্সে যা যা শিখবেন",
      detailsHeading: "কোর্সের বিস্তারিত ও সিলেবাস",
      detailsSub:
        "৪টি সাজানো মডিউলে AI বেসিক থেকে শুরু করে রিয়েল YouTube ও Instagram কনটেন্ট পাবলিশ করা শিখবেন।",
      enrollBatch: "ব্যাচ ০১-এ ভর্তি হোন",
      resourcesHeading: "কোর্স প্রিভিউ ও স্টাডি প্ল্যান",
      resourcesSub:
        "কোর্সের ভিডিও দেখুন এবং ৭ দিনের সম্পূর্ণ শেখার পরিকল্পনাটি ডাউনলোড করুন।",
      videoHeading: "কোর্স পরিচিতি ভিডিও",
      planHeading: "১:১ Claude ও Gemini AI ভিডিও কোর্স প্ল্যান",
      offerLabel: "বিশেষ অফার",
      offerPrice: "৫০০ টাকা",
      downloadPlan: "PDF ডাউনলোড",
      enrollNow: "WhatsApp-এ ভর্তি হোন",
      features: [
        "AI ফান্ডামেন্টালস",
        "ChatGPT, Claude এবং Gemini",
        "YouTube চ্যানেল তৈরি",
        "Instagram অ্যাকাউন্ট তৈরি",
        "AI ভিডিও প্রোডাকশন",
        "স্ক্রিপ্টরাইটিং ও প্রম্পট ইঞ্জিনিয়ারিং",
        "ভিডিও এডিটিং",
        "SEO এবং কনটেন্ট স্ট্র্যাটেজি",
        "প্র্যাকটিক্যাল প্রজেক্ট",
      ],
      curriculum: [
        {
          week: "মডিউল ১",
          title: "AI ফান্ডামেন্টালস ও প্রম্পট ইঞ্জিনিয়ারিং",
          topics: [
            "ChatGPT, Claude এবং Gemini-এর শক্তি ও ব্যবহার বোঝা",
            "ক্রিয়েটরদের জন্য বাংলা ও ইংরেজি প্রম্পট ফ্রেমওয়ার্ক",
            "ভাইরাল নিশ ও অডিয়েন্স রিসার্চ করার কৌশল",
          ],
        },
        {
          week: "মডিউল ২",
          title: "YouTube ও Instagram চ্যানেল সেটআপ",
          topics: [
            "একদম শুরু থেকে YouTube ও Instagram অ্যাকাউন্ট তৈরি",
            "চ্যানেল ব্র্যান্ডিং, বায়ো অপটিমাইজেশন ও নিশ পজিশনিং",
            "দেশি ও গ্লোবাল দর্শকের জন্য কনটেন্ট পিলার তৈরি",
          ],
        },
        {
          week: "মডিউল ৩",
          title: "স্ক্রিপ্টরাইটিং, AI ভিডিও প্রোডাকশন ও এডিটিং",
          topics: [
            "AI দিয়ে হুক-স্টোরি-CTA ফরম্যাটে স্ক্রিপ্ট লেখা",
            "AI ভয়েসওভার, ভিজ্যুয়াল, B-roll ও ফেসলেস ভিডিও তৈরি",
            "মোবাইল ও কম্পিউটারে Reels, Shorts এবং লং ভিডিও এডিটিং",
          ],
        },
        {
          week: "মডিউল ৪",
          title: "SEO, কনটেন্ট স্ট্র্যাটেজি ও প্র্যাকটিক্যাল প্রজেক্ট",
          topics: [
            "YouTube SEO, টাইটেল, থাম্বনেইল ও রিটেনশন অ্যানালিটিক্স",
            "Instagram Reels গ্রোথ অ্যালগরিদম ও পোস্টিং ক্যালেন্ডার",
            "ক্যাপস্টোন প্রজেক্ট: নিজের প্রথম ৩টি পোর্টফোলিও কনটেন্ট পাবলিশ",
          ],
        },
      ],
    },
    pricing: {
      eyebrow: "প্রথম ব্যাচের বিশেষ অফার",
      title: "সহজ ও সাশ্রয়ী কোর্স ফি",
      subtitle:
        "আপনার লক্ষ্য অনুযায়ী পছন্দের প্যাকেজ বেছে নিন। প্রথম ব্যাচের শিক্ষার্থীদের জন্য থাকছে বিশেষ ছাড়।",
      popular: "সবচেয়ে জনপ্রিয়",
      firstBatch: "প্রথম ব্যাচ",
      regular: "রেগুলার",
      enrollBtn: "ভর্তি হোন",
      tiers: [
        {
          id: "basic",
          name: "Basic",
          subtitle: "নতুনদের জন্য সেলফ-পেসড ফাউন্ডেশন",
          firstBatchPrice: "৳৯৯৯",
          regularPrice: "৳১,৪৯৯",
          features: [
            "রেকর্ডেড ভিডিও লেসন",
            "AI প্রম্পট লাইব্রেরি",
            "লার্নিং রিসোর্স",
            "প্র্যাকটিক্যাল অ্যাসাইনমেন্ট",
          ],
        },
        {
          id: "professional",
          name: "Professional",
          subtitle: "লাইভ ক্লাস ও গাইডেন্সসহ পূর্ণাঙ্গ প্যাকেজ",
          firstBatchPrice: "৳১,৯৯৯",
          regularPrice: "৳২,৪৯৯",
          popular: true,
          features: [
            "Basic প্যাকেজের সবকিছু",
            "লাইভ প্র্যাকটিক্যাল ক্লাস",
            "প্রাইভেট স্টুডেন্ট কমিউনিটি",
            "প্রজেক্ট ফিডব্যাক",
            "কোর্স সমাপ্তি সার্টিফিকেট",
            "১২ মাসের অ্যাক্সেস",
          ],
        },
        {
          id: "mentorship",
          name: "Mentorship",
          subtitle: "ব্যক্তিগত রিভিউ ও চ্যানেল লঞ্চ সাপোর্ট",
          firstBatchPrice: "৳২,৯৯৯",
          regularPrice: "৳৩,৯৯৯",
          features: [
            "Professional প্যাকেজের সবকিছু",
            "গ্রুপ মেন্টরশিপ",
            "ব্যক্তিগত প্রজেক্ট রিভিউ",
            "YouTube চ্যানেল অডিট",
            "পোর্টফোলিও গাইডেন্স",
          ],
        },
      ],
    },
    categories: {
      eyebrow: "লার্নিং ট্র্যাক",
      title: "কোর্স ক্যাটাগরি",
      subtitle:
        "বাংলাদেশি শিক্ষার্থীদের অনলাইন ক্যারিয়ার ও স্কিল ডেভেলপমেন্টের জন্য সাজানো ট্র্যাকসমূহ।",
      exploreTrack: "ট্র্যাক দেখুন →",
      items: [
        {
          id: "ai-automation",
          title: "AI ও অটোমেশন",
          subTitle: "AI & Automation",
          description:
            "ChatGPT, Claude, Gemini, প্রম্পট ইঞ্জিনিয়ারিং এবং প্রতিদিনের কাজের স্মার্ট অটোমেশন শিখুন।",
          badge: "ফ্ল্যাগশিপ ট্র্যাক",
        },
        {
          id: "content-creation",
          title: "কনটেন্ট ক্রিয়েশন",
          subTitle: "Content Creation",
          description:
            "YouTube চ্যানেল, Instagram Reels, AI ভিডিও প্রোডাকশন, স্টোরিটেলিং এবং ভিডিও এডিটিং।",
          badge: "সবচেয়ে জনপ্রিয়",
        },
        {
          id: "web-development",
          title: "ওয়েব ডেভেলপমেন্ট",
          subTitle: "Web Development",
          description:
            "নতুনদের জন্য ধাপে ধাপে আধুনিক ওয়েবসাইট, ল্যান্ডিং পেজ এবং পোর্টফোলিও সাইট তৈরি।",
          badge: "শীঘ্রই আসছে",
        },
        {
          id: "freelancing-digital",
          title: "ফ্রিল্যান্সিং ও ডিজিটাল স্কিল",
          subTitle: "Freelancing & Digital Skills",
          description:
            "ক্লায়েন্ট কমিউনিকেশন, পোর্টফোলিও তৈরি এবং দেশি-বিদেশি ক্লায়েন্টের জন্য প্র্যাকটিক্যাল ডিজিটাল সার্ভিস।",
          badge: "ক্যারিয়ার ট্র্যাক",
        },
      ],
    },
    about: {
      eyebrow: "NotunSkill সম্পর্কে • নতুন Skill",
      titlePrefix: "কেন বেছে নেবেন ",
      titleBrand: "NotunSkill",
      p1: "বাংলাদেশের শিক্ষার্থী, বিগিনার, ফ্রিল্যান্সার এবং নতুন কনটেন্ট ক্রিয়েটরদের জন্য তৈরি NotunSkill—যাতে কঠিন টেকনিক্যাল ভাষা বা বেশি খরচের বাধা ছাড়াই সবাই বাস্তবসম্মত ডিজিটাল স্কিল শিখতে পারে।",
      p2: "আমাদের লক্ষ্য হলো সহজ বাংলা ও ইংরেজিতে হাতে-কলমে AI, Content Creation এবং Digital Skill শেখানো—যাতে যে কেউ শূন্য থেকে শুরু করে নিজের ক্যারিয়ার বা ক্রিয়েটর জার্নি শুরু করতে পারে।",
      benefits: [
        {
          id: "beginner-friendly",
          title: "একদম শুরু থেকে শেখার সুযোগ",
          subTitle: "Beginner-Friendly Learning",
          description:
            "পূর্বের কোনো টেকনিক্যাল অভিজ্ঞতার প্রয়োজন নেই। প্রতিটি বিষয় একদম সহজ ধাপে ধাপে শেখানো হয়।",
        },
        {
          id: "practical-projects",
          title: "প্র্যাকটিক্যাল প্রজেক্ট-ভিত্তিক ট্রেনিং",
          subTitle: "Practical Project-Based Training",
          description:
            "শুধু থিওরি নয়—আপনি নিজেই তৈরি করবেন রিয়েল YouTube ভিডিও, Instagram Reels, প্রম্পট এবং পোর্টফোলিও।",
        },
        {
          id: "bangla-english",
          title: "বাংলা ও ইংরেজি সহজ ভাষায় নির্দেশনা",
          subTitle: "Bangla and English Instruction",
          description:
            "প্রয়োজনীয় ইংরেজি ইন্ডাস্ট্রি টার্মের পাশাপাশি সাবলীল বাংলায় পুরো বিষয়গুলো বুঝে শেখার সুবিধা।",
        },
        {
          id: "affordable-pricing",
          title: "সবার নাগালে সাশ্রয়ী কোর্স ফি",
          subTitle: "Affordable Course Pricing",
          description:
            "বাংলাদেশি শিক্ষার্থী ও তরুণ ক্রিয়েটরদের কথা ভেবে কোর্স ফি রাখা হয়েছে সবার সামর্থ্যের মধ্যে।",
        },
      ],
    },
    projects: {
      eyebrow: "স্টুডেন্ট প্রজেক্ট শোকেস",
      title: "NotunSkill-এ আপনি যা যা তৈরি করবেন",
      subtitle:
        "শিক্ষার্থীরা কোর্সে যে ধরনের YouTube ভিডিও, Instagram Reels, AI কনটেন্ট এবং ডিজিটাল পোর্টফোলিও তৈরি করে তার বাস্তব প্রিভিউ।",
      note: "ব্যাচ ০১ • শিক্ষার্থীদের বাস্তব প্রজেক্ট",
      items: [
        {
          id: "proj-1",
          category: "YouTube Videos",
          title: "টেক এক্সপ্লেইনার চ্যানেল লঞ্চ",
          description:
            "Claude দিয়ে স্ক্রিপ্ট, পরিষ্কার ভয়েস এবং রিটেনশন হুকসহ ৬ মিনিটের বাংলা টেক এক্সপ্লেইনার ভিডিও।",
          metricLabel: "১৪.২K ভিউ • YouTube",
        },
        {
          id: "proj-2",
          category: "Instagram Reels",
          title: "৩০ দিনের AI প্রোডাক্টিভিটি Reels সিরিজ",
          description:
            "বাংলাদেশি বিশ্ববিদ্যালয় শিক্ষার্থীদের জন্য ডায়নামিক ক্যাপশনসহ শর্ট-ফর্ম ভার্টিক্যাল Reels।",
          metricLabel: "৪৮K+ প্লে • Reels",
        },
        {
          id: "proj-3",
          category: "AI-Generated Content",
          title: "বাইলিঙ্গুয়াল ব্র্যান্ড স্টোরিটেলিং কিট",
          description:
            "ঢাকার একটি লোকাল ই-কমার্স ব্র্যান্ডের জন্য AI ভিজ্যুয়াল মুডবোর্ড, অ্যাড কপি ও ক্যারোসেল পোস্ট।",
          metricLabel: "২৪টি ব্র্যান্ড অ্যাসেট • AI কনটেন্ট",
        },
        {
          id: "proj-4",
          category: "Websites & Digital",
          title: "ক্রিয়েটর পোর্টফোলিও ও লিংক হাব",
          description:
            "ভিডিও রিল, সার্ভিস লিস্ট এবং WhatsApp বুকিংসহ রেসপন্সিভ পার্সোনাল ক্রিয়েটর পোর্টফোলিও।",
          metricLabel: "লাইভ পোর্টফোলিও • ডিজিটাল",
        },
      ],
    },
    testimonials: {
      eyebrow: "শিক্ষার্থীদের মতামত",
      title: "স্টুডেন্ট টেস্টিমোনিয়াল",
      subtitle:
        "বাংলাদেশের শিক্ষার্থী ও নতুন ক্রিয়েটররা কীভাবে NotunSkill থেকে প্র্যাকটিক্যাল স্কিল শিখছেন তা জানুন।",
      items: [
        {
          id: "test-1",
          name: "আরিফ হাসান",
          role: "বিশ্ববিদ্যালয় শিক্ষার্থী, ঢাকা",
          badge: "ব্যাচ ০১ শিক্ষার্থী",
          quote:
            "সহজ বাংলায় ধাপে ধাপে শেখানোর কারণে ChatGPT ও ভিডিও এডিটিং খুব সহজ মনে হয়েছে। মাত্র ৩ সপ্তাহেই আমার প্রথম YouTube এক্সপ্লেইনার ভিডিও পাবলিশ করেছি।",
        },
        {
          id: "test-2",
          name: "নুসরাত জাহান",
          role: "কনটেন্ট ক্রিয়েটর, চট্টগ্রাম",
          badge: "ব্যাচ ০১ শিক্ষার্থী",
          quote:
            "Gemini, Claude এবং Reels স্ট্র্যাটেজি একসাথে শেখায় নিজের চ্যানেল শুরু করার ও নিয়মিত কনটেন্ট দেওয়ার আত্মবিশ্বাস পেয়েছি।",
        },
        {
          id: "test-3",
          name: "তানভীর আহমেদ",
          role: "ফ্রিল্যান্স ভিডিও এডিটর, সিলেট",
          badge: "ব্যাচ ০১ শিক্ষার্থী",
          quote:
            "প্র্যাকটিক্যাল অ্যাসাইনমেন্ট ও সাশ্রয়ী ফি-এর কারণে বাংলাদেশের নতুনদের জন্য NotunSkill সত্যিই অসাধারণ একটি প্ল্যাটফর্ম।",
        },
      ],
    },
    faq: {
      eyebrow: "সাধারণ জিজ্ঞাসা",
      title: "প্রায়ই জিজ্ঞাসিত প্রশ্ন (FAQ)",
      subtitle: "ভর্তি হওয়ার আগে নতুন শিক্ষার্থীদের সাধারণ প্রশ্ন ও উত্তর।",
      items: [
        {
          id: "faq-1",
          question: "এই কোর্সটি কি একদম নতুনদের (Beginners) জন্য উপযোগী?",
          answer:
            "হ্যাঁ! সবকিছু একদম শূন্য থেকে সহজ বাংলা ও ইংরেজিতে শেখানো হয়। আপনি আগে কখনো AI টুল ব্যবহার না করলেও বা ভিডিও এডিট না জানলেও সহজেই শিখতে পারবেন।",
        },
        {
          id: "faq-2",
          question: "কোর্স করতে কি পেইড AI সাবস্ক্রিপশন লাগবে?",
          answer:
            "না। ChatGPT, Claude এবং Gemini-এর ফ্রি ভার্সন এবং ফ্রি এডিটিং টুল ব্যবহার করেই পুরো কোর্সের প্র্যাকটিক্যাল কাজ শেষ করতে পারবেন।",
        },
        {
          id: "faq-3",
          question: "কীভাবে কোর্সে ভর্তি (Enroll) হবো?",
          answer:
            "আপনার পছন্দের প্যাকেজের (Basic, Professional বা Mentorship) 'ভর্তি হোন' বাটনে ক্লিক করে নাম ও WhatsApp নম্বর দিন, অথবা সরাসরি WhatsApp-এ মেসেজ করুন। আমাদের টিম আপনাকে পেমেন্ট ও ব্যাচের সময়সূচি জানিয়ে দেবে।",
        },
        {
          id: "faq-4",
          question: "মোবাইল ফোন দিয়ে কি কোর্স করা যাবে?",
          answer:
            "হ্যাঁ! বেশিরভাগ লেসন, AI প্রম্পট, স্ক্রিপ্টরাইটিং এবং Reels/Shorts এডিটিং সরাসরি স্মার্টফোন দিয়েই প্র্যাকটিস করা যাবে। ল্যাপটপ থাকলে ভালো, তবে শুরু করার জন্য বাধ্যতামূলক নয়।",
        },
        {
          id: "faq-5",
          question: "কোর্স শেষে কি সার্টিফিকেট পাওয়া যাবে?",
          answer:
            "হ্যাঁ, Professional এবং Mentorship প্যাকেজের শিক্ষার্থীরা প্র্যাকটিক্যাল অ্যাসাইনমেন্ট সম্পন্ন করলে NotunSkill থেকে ভেরিফায়েড সার্টিফিকেট পাবেন।",
        },
        {
          id: "faq-6",
          question: "কোর্সের অ্যাক্সেস কতদিন থাকবে?",
          answer:
            "Professional এবং Mentorship প্যাকেজে ১২ মাসের অ্যাক্সেস থাকবে। Basic প্যাকেজের শিক্ষার্থীরা ব্যাচের রেকর্ডেড কারিকুলাম ও রিসোর্সগুলোর পূর্ণ অ্যাক্সেস পাবেন।",
        },
      ],
    },
    contact: {
      eyebrow: "যোগাযোগ করুন",
      title: "NotunSkill-এর সাথে যোগাযোগ",
      subtitle:
        "ব্যাচ ০১, সিলেবাস বা ভর্তি সংক্রান্ত কোনো প্রশ্ন থাকলে যেকোনো সময় মেসেজ করুন—আমাদের টিম সাহায্য করতে প্রস্তুত।",
      emailLabel: "ইমেইল করুন",
      whatsappLabel: "WhatsApp সাপোর্ট",
      whatsappValue: "WhatsApp-এ কথা বলুন",
      whatsappBtn: "মেসেজ করুন",
      fbLabel: "ফেসবুক পেজ",
      location: "সারা বাংলাদেশের শিক্ষার্থীদের জন্য",
      nameLabel: "আপনার নাম",
      namePlaceholder: "আপনার পূর্ণ নাম",
      contactLabel: "ইমেইল অথবা WhatsApp নম্বর",
      contactPlaceholder: "you@example.com অথবা 017XXXXXXXX",
      msgLabel: "আপনার বার্তা",
      msgPlaceholder:
        "AI Content Creator Masterclass, ক্লাস শিডিউল বা ভর্তি সম্পর্কে জিজ্ঞাসা করুন...",
      sendBtn: "মেসেজ পাঠান",
      sentTitle: "মেসেজ পাওয়া গেছে!",
      sentDesc:
        "NotunSkill-এ যোগাযোগ করার জন্য ধন্যবাদ। আমাদের স্টুডেন্ট সাপোর্ট টিম শীঘ্রই আপনার সাথে যোগাযোগ করবে।",
      sendAnother: "আরেকটি মেসেজ পাঠান",
    },
    footer: {
      desc: "NotunSkill (নতুন Skill) বাংলাদেশের শিক্ষার্থী, বিগিনার, ফ্রিল্যান্সার ও ক্রিয়েটরদের জন্য একটি প্র্যাকটিক্যাল AI এবং ডিজিটাল স্কিল লার্নিং প্ল্যাটফর্ম।",
      quickLinks: "দ্রুত লিংক",
      categories: "কোর্স ক্যাটাগরি",
      supportLegal: "সাপোর্ট ও নীতিমালা",
      privacy: "প্রাইভেসি পলিসি",
      terms: "শর্তাবলী (Terms)",
      whatsappHelp: "WhatsApp হেল্পডেস্ক",
      rights: "© ২০২৬ NotunSkill (নতুন Skill)। সর্বস্বত্ব সংরক্ষিত।",
      madeIn: "বাংলাদেশের শিক্ষার্থীদের জন্য তৈরি 🇧🇩",
    },
  },
};
