import type { Translation } from "./types";

/**
 * English copy.
 * Technology names, programming languages, project names and the university
 * name stay in their original form on purpose.
 */
export const en: Translation = {
  meta: {
    name: "Askar Balakhazy",
    role: "Software Engineering student",
    description:
      "Portfolio of a second-year Software Engineering student at Astana IT University: projects, skills and learning goals.",
  },

  nav: {
    about: "About",
    projects: "Projects",
    skills: "Skills",
    interests: "Interests",
    learning: "What I Want to Learn",
    contact: "Contact",
    menu: "Menu",
    closeMenu: "Close menu",
    language: "Language",
    skipToContent: "Skip to content",
  },

  hero: {
    availability: "Open to internships",
    role: "Software Engineering · 2nd year · Astana IT University",
    intro:
      "I'm learning to build modern web products end to end — from the interface to the server side. What interests me most is how development works in real teams, not only in coursework.",
    ctaProjects: "View projects",
    ctaContact: "Get in touch",
  },

  about: {
    label: "About",
    title: "Learning by building",
    paragraphs: [
      "I'm a second-year Software Engineering student at Astana IT University. I enjoy creating websites and applications — from the initial idea and user interface all the way to implementing features and working with data.",
      "I also worked on the admissions committee at Astana IT University, helping prospective students with admissions and state grant applications.",
      "Beyond that, I follow developments in artificial intelligence and new developer tools. I'm curious how AI is changing what companies expect from engineers, which parts of the workflow it simplifies, and how it shapes the way software products are built.",
      "I learn best by doing. I like working on my own projects, trying out new technologies, digging into errors and finding solutions on my own. I believe that building things is what makes technology truly click — it's where you understand how it works and how to apply what you've learned.",
    ],
    facts: [
      { label: "University", value: "Astana IT University" },
      { label: "Major", value: "Software Engineering" },
      { label: "Year", value: "2nd year" },
      { label: "Focus", value: "Frontend and full-stack" },
    ],
  },

  projects: {
    label: "Projects",
    title: "Three projects, three different problems",
    description:
      "Coursework and personal projects: neural network experiments, a tool for basketball plays and a fitness website. Source code is available on GitHub.",
    items: {
      "weather-nn": {
        title: "Weather Neural Network Comparison",
        description:
          "An academic weather forecasting project based on data from 10 cities in Kazakhstan. I wrote a Python script to collect and prepare data from weather APIs, trained LSTM, GRU, RNN, and CNN models, and compared their prediction accuracy.",
        visualAlt:
          "Abstract diagram: a weather time series on the left and a multi-layer neural network on the right",
      },
      "draw-a-play": {
        title: "Draw a Play",
        description:
          "An interactive 3D web app for creating basketball plays. It lets you position players on the court, draw movement paths, set up screens, play back sequences at different speeds, and view a shot chart.",
        visualAlt:
          "Screenshot of the 3D app showing a basketball court, player figures and playback controls",
      },
      "experience-fitness": {
        title: "Experience Fitness",
        description:
          "A multi-page website for a fitness club in Astana. I built the page structure, responsive layout, trainer and program cards, and booking forms for free trials and memberships with input validation.",
        visualAlt:
          "Screenshot of the Experience Fitness website with the club logo and gym photos",
      },
    },
    viewCode: "GitHub",
    viewDemo: "Live demo",
    linkNotSet: "link not set",
  },

  skills: {
    label: "Skills",
    title: "Technologies I work with",
    description:
      "Technologies I've used in personal and academic projects.",
    groups: [
      { title: "Frontend", items: ["HTML", "CSS", "JavaScript", "Next.js", "Three.js"] },
      { title: "Programming languages", items: ["Java", "Python"] },
      { title: "Databases", items: ["PostgreSQL"] },
      { title: "Tools", items: ["Vercel", "Linux", "GitHub"] },
    ],
  },

  interests: {
    label: "Interests",
    title: "What keeps my attention",
    description:
      "Three areas that shape what I read, build and learn next.",
    items: [
      {
        title: "Artificial intelligence",
        description:
          "I follow the progress of AI, neural networks and new tools. What fascinates me most is watching how AI is reshaping developers' work — which tasks can now be done faster, and which new skills are becoming essential.",
      },
      {
        title: "Web development",
        description:
          "I enjoy building websites and apps, working on interfaces and understanding how everything works under the hood. Trying new technologies and moving from simple pages to more complex projects is what keeps me motivated.",
      },
      {
        title: "Sports",
        description:
          "In my free time I go to the gym and play basketball. Sport helps me step away from studying and coding, and gives me a way to keep improving outside of tech.",
      },
    ],
  },

  learning: {
    label: "What I want to learn",
    title: "Plans for the next few years",
    description: "The goals I've set for myself as a developer.",
    goalsLabel: "Goals",
    goals: [
      "Become a strong full-stack developer",
      "Learn to build production-ready applications",
      "Get better at working with AI coding agents",
      "Gain experience in a real product team",
    ],
  },

  contact: {
    label: "Contact",
    title: "Get in touch",
    description:
      "Open to conversations about internships, student projects and development. Any channel below is a good way to reach me.",
    channels: {
      github: "GitHub",
      telegram: "Telegram",
      email: "Email",
    },
    linkNotSet: "Link not set",
  },

  footer: {
    builtWith: "Built with Next.js, Tailwind CSS and Framer Motion",
    backToTop: "Back to top",
  },
};
