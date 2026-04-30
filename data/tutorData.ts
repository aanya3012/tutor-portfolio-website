import {
  Award,
  BookOpen,
  Brain,
  CalendarCheck,
  GraduationCap,
  LineChart,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Sparkles,
  Users
} from "lucide-react";

export const tutorData = {
  site: {
    name: "Ms. Sangeeta Giri",
    title: "Private Science Mentor",
    description:
      "Premium one-to-one tutoring for ambitious students preparing for board exams, and university pathways.",
    keywords: ["private tutor", "zoology tutor", "science tutor", "online tutoring", "botany tutor"],
    url: "https://tutoring-portfolio.example.com"
  },
  nav: [
    { label: "About", href: "#about" },
    { label: "Qualifications", href: "#qualifications" },
    { label: "Subjects", href: "#subjects" },
    { label: "Reviews", href: "#testimonials" },
    { label: "FAQ", href: "#faq" }
  ],
  cta: {
    primary: "Book Demo",
    secondary: "Contact",
    primaryHref: "#contact",
    secondaryHref: "#contact"
  },
  hero: {
    eyebrow: "Private tutoring for focused academic growth",
    headline: "Expert tutoring that turns difficult concepts into confident results.",
    subheadline:
      "I help middle and high school students master science that would be core zoology botany through structured lessons, diagnostic feedback, and exam-ready practice.",
    stats: [
      { value: "12+", label: "Years teaching" },
      { value: "600+", label: "Students mentored" },
      { value: "96%", label: "Score improvement rate" }
    ],
    highlights: [
      { icon: Sparkles, label: "Personal learning plans" },
      { icon: CalendarCheck, label: "Weekly progress reviews" },
      { icon: LineChart, label: "Result-driven practice" }
    ]
  },
  about: {
    eyebrow: "About the tutor",
    title: "Calm, rigorous teaching for students who want clarity.",
    paragraphs: [
      "My lessons blend academic precision with patient coaching, so students understand why a method works instead of memorizing steps under pressure.",
      "Every student begins with a diagnostic session. From there, I build a plan around gaps, goals, school curriculum, and upcoming exams."
    ],
    principles: [
      { icon: Brain, title: "Concept-first learning", text: "Students learn the reasoning behind formulas, proofs, and problem-solving methods." },
      { icon: Users, title: "Parent-visible progress", text: "Families receive concise updates after milestones, tests, and revision cycles." },
      { icon: BookOpen, title: "Exam-aligned practice", text: "Worksheets and mock tests mirror the board, class, and difficulty level." }
    ]
  },
  qualifications: {
    eyebrow: "Qualifications",
    title: "Academic depth with real classroom experience.",
    items: [
      {
        year: "2012",
        type: "Degree",
        title: "M.Sc. Mathematics",
        institution: "University of Delhi",
        detail: "Specialized in applied mathematics and mathematical modeling."
      },
      {
        year: "2015",
        type: "Certification",
        title: "B.Ed. Secondary Education",
        institution: "Jamia Millia Islamia",
        detail: "Focused on differentiated instruction and assessment design."
      },
      {
        year: "2016-2026",
        type: "Experience",
        title: "Private Tutor & Academic Coach",
        institution: "Independent practice",
        detail: "Mentored students across CBSE, ICSE, IGCSE, IB, and AP pathways."
      }
    ],
    metrics: [
      { icon: GraduationCap, value: "2", label: "Advanced degrees" },
      { icon: Award, value: "40+", label: "Top percentile exam results" },
      { icon: MapPin, value: "5", label: "Curricula supported" }
    ]
  },
  subjects: {
    eyebrow: "Subjects",
    title: "Structured support across core academic tracks.",
    cards: [
      {
        title: "Mathematics",
        levels: "Classes 6-12, SAT, AP, IB",
        topics: ["Algebra", "Calculus", "Geometry", "Statistics"],
        accent: "from-sky-500 to-blue-700"
      },
      {
        title: "Physics",
        levels: "Classes 8-12, IGCSE, CBSE",
        topics: ["Mechanics", "Electricity", "Optics", "Modern Physics"],
        accent: "from-cyan-500 to-indigo-600"
      },
      {
        title: "Chemistry",
        levels: "Classes 8-10 foundation",
        topics: ["Stoichiometry", "Periodic Trends", "Bonding", "Acids & Bases"],
        accent: "from-blue-500 to-teal-500"
      },
      {
        title: "Exam Strategy",
        levels: "Board exams and competitive prep",
        topics: ["Mock Tests", "Error Logs", "Revision Plans", "Time Management"],
        accent: "from-indigo-500 to-slate-700"
      }
    ]
  },
  testimonials: {
    eyebrow: "Student stories",
    title: "Trusted by families who want steady progress.",
    reviews: [
      {
        quote:
          "The sessions were structured, kind, and incredibly effective. My daughter moved from avoiding biology to choosing advanced problems on her own.",
        name: "Priya Sharma",
        role: "Parent, Grade 10 CBSE"
      },
      {
        quote:
          "I finally understood theory instead of memorizing it. The weekly mock tests made my board exam feel familiar.",
        name: "Arjun Rao",
        role: "Student, Grade 12"
      },
      {
        quote:
          "Clear communication, excellent resources, and visible improvement after every month. We always knew what was being worked on.",
        name: "Neha Iyer",
        role: "Parent, IGCSE"
      }
    ]
  },
  contact: {
    eyebrow: "Get started",
    title: "Book a diagnostic demo lesson.",
    description:
      "Share a few details and I will respond with available slots, lesson format, and the best starting plan.",
    whatsappLabel: "WhatsApp Inquiry",
    whatsappHref: "https://wa.me/919876543210?text=Hello%2C%20I%20would%20like%20to%20book%20a%20demo%20class.",
    successMessage: "Thanks. Your inquiry is ready, and I will get back to you shortly.",
    fields: {
      name: "Name",
      email: "Email",
      phone: "Phone",
      classLevel: "Class",
      subject: "Subject",
      message: "Message"
    },
    placeholders: {
      name: "Student or parent name",
      email: "name@example.com",
      phone: "+91 98765 43210",
      classLevel: "Grade 10 CBSE",
      subject: "Mathematics",
      message: "Tell me about goals, exam dates, or topics that feel difficult."
    },
    validation: {
      required: "This field is required.",
      email: "Please enter a valid email address.",
      phone: "Please enter a valid phone number.",
      message: "Please share at least 20 characters."
    },
    contactCards: [
      { icon: Mail, label: "Email", value: "hello@aanyatutoring.com" },
      { icon: Phone, label: "Phone", value: "+91 98765 43210" },
      { icon: MessageCircle, label: "Response", value: "Within 24 hours" }
    ]
  },
  faq: {
    eyebrow: "FAQ",
    title: "Clear answers before the first class.",
    items: [
      {
        question: "Are classes online or in person?",
        answer: "Most sessions are online with a shared whiteboard, lesson notes, and practice sheets. In-person slots are limited by location and schedule."
      },
      {
        question: "Do you provide trial classes?",
        answer: "Yes. The first demo is diagnostic, so students leave with feedback and a recommended study plan."
      },
      {
        question: "How do you track progress?",
        answer: "Students complete short checks, mock tests, and revision tasks. Parents receive focused updates after key milestones."
      },
      {
        question: "Which boards do you support?",
        answer: "I support CBSE, ICSE, IGCSE, IB MYP/DP, AP foundations, and selected competitive exam tracks."
      }
    ]
  },
  footer: {
    note: "Premium private tutoring for mathematics and science.",
    copyright: "All rights reserved."
  }
};

export type TutorData = typeof tutorData;
