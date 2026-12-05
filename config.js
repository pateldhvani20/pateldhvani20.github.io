window.CONFIG = {
  fullName: "Dhvani Patel",
  firstName: "Dhvani",
  lastName: "Patel",
  role: "AI/ML Engineer · Python Developer",
  cityStatus: "Vadodara · Open to AI/ML internships",
  accentColor: "#ff9a4d",

  media: {
    desktop: "media/film.mp4",
    mobile: "media/film_mobile.mp4",
    poster: "media/poster.jpg",
    resume: "media/resume.pdf",
    mobileBreakpoint: 760
  },

  nav: [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "work", label: "Work" },
    { id: "skills", label: "Skills" },
    { id: "resume", label: "Resume" },
    { id: "contact", label: "Contact" }
  ],

  intro: {
    greeting: "Hi, I'm",
    scrollHint: "Scroll to begin"
  },

  about: {
    eyebrow: "01 - About",
    title: "I build AI that solves real problems.",
    bio: "BCA student who builds end-to-end AI apps with Python, FastAPI and Flutter. Winner of the AIverse Challenge, with projects in cybersecurity, computer vision and agent-based systems.",
    stats: [
      { value: "4", label: "AI projects" },
      { value: "4", label: "certifications" },
      { value: "2", label: "awards" }
    ]
  },

  work: {
    eyebrow: "02 - Work",
    title: "Selected Projects",
    projects: [
      {
        name: "ThreatSense",
        stack: ["Python", "FastAPI", "Flutter"],
        summary: "Phishing, scam and QR code detection in one mobile app."
      },
      {
        name: "Financial Advisor Agent",
        stack: ["Python", "Streamlit", "OCR"],
        summary: "Extracts expenses from receipts and organizes spending insights."
      },
      {
        name: "IndiaRun Resume Ranker",
        stack: ["Python", "ML"],
        summary: "Ranks resumes against job requirements using NLP and scoring."
      }
    ]
  },

  skills: {
    eyebrow: "03 - Skills",
    title: "Technical Stack",
    items: [
      "Python",
      "FastAPI",
      "Flask",
      "Streamlit",
      "Flutter",
      "TensorFlow",
      "Scikit-learn",
      "OpenCV",
      "Pandas",
      "NumPy",
      "SQL",
      "Git"
    ]
  },

  resume: {
    eyebrow: "04 - Resume",
    title: "Experience & Education",
    downloadLabel: "Download Resume PDF",
    experience: [
      {
        role: "Applied AI Residency Intern",
        org: "Capabl India (Agentic AI Saksham)",
        period: "2026"
      }
    ],
    education: [
      {
        degree: "BCA (Honours)",
        school: "Parul University",
        period: "2026–2028",
        detail: "CGPA 8.11"
      }
    ]
  },

  contact: {
    eyebrow: "05 - Contact",
    title: "Let's build something together.",
    subtitle: "Available for AI/ML internships, applied research, and Python backend collaborations.",
    email: "dhvanip884@gmail.com",
    links: [
      {
        label: "LinkedIn",
        url: "https://linkedin.com/in/dhvani-ashwinkumar-patel-27552139b"
      },
      {
        label: "GitHub",
        url: "https://github.com/pateldhvani20"
      }
    ]
  },

  // Film timeline segments (film_master.mp4 = 22.25s, 24fps)
  // from === to defines a HOLD where the film pauses while a section is read.
  segments: [
    { t: [0.0, 0.0], h: 0.35, id: "home" },
    { t: [0.0, 2.5], h: 1.3 },
    { t: [2.5, 2.5], h: 0.7 },
    { t: [2.5, 8.0], h: 2.0 },
    { t: [8.0, 8.0], h: 1.5, id: "about" },
    { t: [8.0, 10.5], h: 1.1 },
    { t: [10.5, 13.0], h: 1.1 },
    { t: [13.0, 13.0], h: 2.5, id: "work", navStop: 0.9 },
    { t: [13.0, 16.5], h: 1.4 },
    { t: [16.5, 18.0], h: 1.3 },
    { t: [18.0, 18.0], h: 1.3, id: "skills" },
    { t: [18.0, 19.5], h: 0.8 },
    { t: [19.5, 20.5], h: 0.9 },
    { t: [20.5, 20.5], h: 1.6, id: "resume" },
    { t: [20.5, 22.25], h: 1.1 },
    { t: [22.25, 22.25], h: 1.5, id: "contact" }
  ],

  // Desktop horizontal shift keyframes (vw) over film time t
  shiftKeyframes: [
    { t: 0.0, x: 22 },
    { t: 3.5, x: 22 },
    { t: 7.0, x: 18 },
    { t: 8.6, x: 18 },
    { t: 10.5, x: 6 },
    { t: 12.6, x: -9 },
    { t: 13.6, x: -9 },
    { t: 16.0, x: -2 },
    { t: 18.4, x: 0 },
    { t: 19.6, x: 20 },
    { t: 20.6, x: 20 },
    { t: 21.2, x: 18 },
    { t: 22.25, x: 18 }
  ],

  // Film-time windows for section visibility [fadeInStart, fadeInEnd, fadeOutStart, fadeOutEnd]
  windows: {
    intro:   [0.0, 0.0, 2.8, 3.6],
    about:   [7.0, 7.8, 8.5, 9.4],
    work:    [12.2, 12.95, 13.15, 13.9],
    skills:  [16.0, 16.5, 18.1, 18.8],
    resume:  [19.5, 20.5, 20.58, 21.1],
    contact: [21.1, 21.95, 99, 99]
  }
};
