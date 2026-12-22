import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  Github,
  Linkedin,
  Mail,
  Download,
  ExternalLink,
  Code2,
  Brain,
  Database,
  BarChart3,
  GraduationCap,
  Award,
  Briefcase,
  Menu,
  X,
  Sparkles,
  MapPin,
  Phone,
  ChevronRight,
  FileText,
  Layers3,
  Cpu,
} from "lucide-react";

const portfolio = {
  name: "Mahmoud Ahmed Nagiub Nafee",
  shortName: "Mahmoud Nagiub",
  title: "Software Engineer | AI Engineer",
  headline:
    "I build robots, apps and AI tools that people can actually use.",
  intro:
    "Software Engineering student specializing in Data Science with hands-on experience in machine learning, data analytics, mobile apps and robotics. I like taking a project all the way from an idea to something you can hold, open or talk to.",
  location: "Cairo, Egypt",
  email: "mahmoud.nagib09@gmail.com",
  phone: "+20 1011534328",
  github: "https://github.com/MahmoudNagiubX",
  linkedin: "https://www.linkedin.com/in/mahmoudnagiubb/",
  cvPath: `${import.meta.env.BASE_URL}Mahmoud_Nagiub_CV.pdf`,
  photoPath: `${import.meta.env.BASE_URL}profile.jpg`,
  stats: [
    { label: "CGPA", value: "3.87 / 4.0" },
    { label: "Internship", value: "120 hrs" },
    { label: "Made in ECU, with INNO", value: "1st place" },
    { label: "Focus", value: "AI & Software Engineering" },
  ],
  about: [
    "I am a Software Engineering student at the Egyptian Chinese University with a Data Science specialization and a strong interest in building intelligent systems that connect software engineering, analytics, and machine learning.",
    "My work combines clean implementation with applied AI, from data preprocessing and model development to dashboarding, APIs, and end-to-end deployment workflows.",
    "My recent projects include a campus guide robot, a kitchen scale that keeps a food diary, and a health screening prototype that explains its results.",
  ],
  skills: {
    "Programming Languages": ["Python", "SQL", "JavaScript"],
    Frontend: ["React", "HTML", "CSS", "JavaScript"],
    Backend: ["Flask", "FastAPI", "API Integration"],
    Databases: ["SQLite", "SQL"],
    "AI / Machine Learning": [
      "Scikit-learn",
      "TensorFlow",
      "Keras",
      "PyTorch",
      "CNNs",
      "Model Evaluation",
      "Supervised Learning",
      "Unsupervised Learning",
    ],
    "Data Science": [
      "Pandas",
      "NumPy",
      "EDA",
      "Feature Engineering",
      "Data Cleaning",
      "ETL",
      "Matplotlib",
      "Seaborn",
      "Power BI",
      "Excel",
    ],
    "Tools & Platforms": ["Git", "Jupyter", "Kaggle", "Google Colab"],
    "Core AI Concepts": [
      "Computer Vision",
      "NLP",
      "Transformers",
      "Embeddings",
      "Model Optimization",
      "Model Deployment",
    ],
  },
  projects: [
    {
      title: "INNO Campus Guide Robot",
      category: "Robotics",
      subtitle: "Voice guide for a university robot",
      image: `${import.meta.env.BASE_URL}projects/inno.webp`,
      description:
        "A robot that listens for \"Hey INNO\", answers questions about the campus out loud and can send itself to the right place. It won 1st place overall at Made in ECU.",
      problem:
        "New students and visitors struggle to find rooms, labs and staff on a large campus.",
      features: [
        "Wake word that runs on the robot itself",
        "Answers from the university's own data first",
        "English, with optional Egyptian Arabic",
        "Only drives to known destinations",
      ],
      tech: ["Python", "Raspberry Pi 5", "Pipecat", "Deepgram", "SQLite"],
      github: "https://github.com/MahmoudNagiubX/Intelligent-Campus-Guide-Robot",
      demo: "",
    },
    {
      title: "Smart Nutrition Scale",
      category: "Hardware",
      subtitle: "A kitchen scale that keeps a food diary",
      image: `${import.meta.env.BASE_URL}projects/scale.webp`,
      description:
        "A real scale with a camera and a phone app. You place a food, confirm what the camera suggests, and the app logs its weight and nutrition.",
      problem:
        "Food apps guess portion sizes. This one measures them.",
      features: [
        "Recognises 14 foods, and you confirm each one",
        "Nutrition values from USDA records",
        "Signed readings from the ESP32 scale",
        "Flutter app with goals and a meal diary",
      ],
      tech: ["Flutter", "FastAPI", "ESP32", "YOLO", "OpenCV"],
      github: "https://github.com/MahmoudNagiubX/Smart-Nutrition-Scale",
      demo: "",
    },
    {
      title: "MDDS 2.0",
      category: "AI",
      subtitle: "Multi-disease screening, research prototype",
      image: `${import.meta.env.BASE_URL}projects/mdds.webp`,
      description:
        "A web app that screens for heart disease, diabetes, kidney disease and brain tumours with five trained models, and explains each result in plain language. It is educational and not a diagnosis.",
      problem:
        "Screening tools usually cover one condition and rarely explain their answer.",
      features: [
        "Health questionnaires with the reasons behind each result",
        "Brain MRI classification and outlining",
        "PDF reports and history",
        "Optional assistant based on MedlinePlus and DailyMed",
      ],
      tech: ["Flask", "React", "CatBoost", "PyTorch", "Docker"],
      github: "https://github.com/MahmoudNagiubX/MDDS-2.0",
      demo: "",
    },
    {
      title: "GradTrack",
      category: "Software",
      subtitle: "Built by a team of four",
      image: `${import.meta.env.BASE_URL}projects/gradtrack.webp`,
      description:
        "A web and Android app where students, supervisors and coordinators follow graduation projects together, from the first proposal to the final review.",
      problem:
        "Teams, supervisors and coordinators lose track of deadlines, files and feedback across chats and spreadsheets.",
      features: [
        "Milestones, tasks and reviews in one place",
        "Separate views for each role",
        "Web app and Android app",
        "Automated tests on every change",
      ],
      tech: ["React", "FastAPI", "PostgreSQL", "Android"],
      github: "https://github.com/MahmoudNagiubX/GradTrack",
      demo: "",
    },
    {
      title: "Smart Life Planner",
      category: "Software",
      subtitle: "Tasks, habits, notes, focus and prayer",
      image: `${import.meta.env.BASE_URL}projects/planner.webp`,
      description:
        "A Flutter app that brings tasks, habits, notes, a focus timer and prayer times together, then suggests a realistic plan for the day, in English and Arabic.",
      problem:
        "Most people keep these in separate apps that know nothing about each other.",
      features: [
        "Lists, calendar, Kanban and timelines",
        "Habit streaks and focus sessions",
        "Prayer times, Qibla and Ramadan goals",
        "Suggested daily plan",
      ],
      tech: ["Flutter", "FastAPI", "PostgreSQL"],
      github: "https://github.com/MahmoudNagiubX/Smart-Life-Planner",
      demo: "",
    },
    {
      title: "Geo Weather",
      category: "AI",
      subtitle: "Rain and heat risk map of Nasr City, Cairo",
      image: `${import.meta.env.BASE_URL}projects/geo.webp`,
      description:
        "A map that divides Nasr City into 411 zones and shows which ones are more exposed to rain or heat, why, and which route avoids the worst of it. A study prototype, not an official warning.",
      problem:
        "A weather app gives one temperature for the whole city. Risk changes from street to street.",
      features: [
        "Rain and heat score for every zone",
        "Reasons behind each score",
        "Safer route comparison",
        "Live forecast and air quality",
      ],
      tech: ["React", "MapLibre", "FastAPI", "scikit-learn", "GeoPandas"],
      github: "https://github.com/MahmoudNagiubX/Egypt-Smart-City-Digital-Twin",
      demo: "",
    },
    {
      title: "Space Invaders",
      category: "Games",
      subtitle: "Arcade game in C++",
      image: `${import.meta.env.BASE_URL}projects/invaders.webp`,
      description:
        "My version of the arcade classic, with 75 aliens, shields that break piece by piece and a saved high score. There is a Windows download.",
      problem:
        "A way to practise object-oriented design on something people can play.",
      features: [
        "Three kinds of alien and a mystery ship",
        "Breakable shields",
        "Saved high score",
      ],
      tech: ["C++", "raylib"],
      github: "https://github.com/MahmoudNagiubX/Space-Invaders-Game",
      demo: "",
      download: "https://github.com/MahmoudNagiubX/Space-Invaders-Game/releases/latest",
    },
    {
      title: "Super Mango",
      category: "Games",
      subtitle: "2D platform game in C++",
      image: `${import.meta.env.BASE_URL}projects/mango.webp`,
      description:
        "A pixel-art platform game with two levels, enemies and coins, written without a game engine. There is a Windows download.",
      problem:
        "A way to learn movement, collisions and animation from scratch.",
      features: [
        "Two levels with their own hazards",
        "Lives, health and score",
        "Animated characters",
      ],
      tech: ["C++", "raylib"],
      github: "https://github.com/MahmoudNagiubX/Super-Mango-Game",
      demo: "",
      download: "https://github.com/MahmoudNagiubX/Super-Mango-Game/releases/latest",
    },
  ],
  experience: [
    {
      type: "experience",
      title: "Data Analyst Intern",
      place: "National Telecommunication Institute (NTI)",
      time: "Aug 2025 – Sep 2025",
      details: [
        "Completed a 120-hour intensive internship focused on data analysis, visualization, machine learning, and reporting.",
        "Applied Python, Pandas, and Scikit-learn for preprocessing, feature engineering, and predictive modeling.",
        "Built Power BI dashboards to visualize KPIs and support decision-making.",
        "Collaborated on end-to-end data pipelines including cleaning and transformation workflows.",
      ],
    },
    {
      type: "education",
      title: "Bachelor of Engineering in Software Engineering",
      place: "Egyptian Chinese University (ECU)",
      time: "Sep 2023 – Oct 2028",
      details: [
        "Data Science Specialization",
        "CGPA: 3.87 / 4.0",
        "Strong academic direction in software engineering, analytics, and AI systems.",
      ],
    },
  ],
  certifications: [
    "Machine Learning Specialization — Coursera (DeepLearning.AI & Stanford Online)",
    "Deep Learning Specialization — Coursera (DeepLearning.AI)",
    "AI & Machine Learning Program — Sprints & Microsoft",
    "Python Fundamentals & Python for Data Analysis — DataCamp",
    "Data Analytics — National Telecommunication Institute (NTI)",
    "Data Analytics Intern — Elevvo",
  ],
  achievements: [
    "1st place overall at Made in ECU with INNO, the campus guide robot.",
    "Took a kitchen scale from its circuit to a working phone app.",
    "CGPA of 3.87 / 4.0 in Software Engineering.",
  ],
  featuredRepos: [
    {
      name: "INNO Campus Guide Robot",
      description: "Campus voice robot. 1st place overall at Made in ECU.",
      link: "https://github.com/MahmoudNagiubX/Intelligent-Campus-Guide-Robot",
      tag: "Robotics",
    },
    {
      name: "Smart Nutrition Scale",
      description: "A kitchen scale, camera and app that log what you eat.",
      link: "https://github.com/MahmoudNagiubX/Smart-Nutrition-Scale",
      tag: "Hardware",
    },
    {
      name: "MDDS 2.0",
      description: "Screening prototype with five trained models and explained results.",
      link: "https://github.com/MahmoudNagiubX/MDDS-2.0",
      tag: "AI",
    },
    {
      name: "GradTrack",
      description: "Graduation project management for students and supervisors.",
      link: "https://github.com/MahmoudNagiubX/GradTrack",
      tag: "Software",
    },
  ],
};

const sectionIds = [
  "home",
  "about",
  "skills",
  "projects",
  "journey",
  "certifications",
  "presence",
  "contact",
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

function SectionHeading({ eyebrow, title, description }) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5 }}
      className="mb-10"
    >
      <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs uppercase tracking-[0.25em] text-fuchsia-200/90">
        <Sparkles className="h-3.5 w-3.5" />
        {eyebrow}
      </div>
      <h2 className="text-3xl font-semibold tracking-tight text-white md:text-4xl">{title}</h2>
      <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-300 md:text-base">{description}</p>
    </motion.div>
  );
}

function NavLink({ item, active, onClick }) {
  return (
    <a
      href={`#${item}`}
      onClick={onClick}
      className={`transition-colors ${
        active
          ? "text-white"
          : "text-slate-300 hover:text-white"
      }`}
    >
      {item.charAt(0).toUpperCase() + item.slice(1)}
    </a>
  );
}

function NeuralBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    let animationFrame;
    let width = 0;
    let height = 0;
    const pointer = { x: null, y: null, radius: 135 };
    let resizeTimeout;

    const particleCount = 58;
    const particles = [];

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const createParticles = () => {
      particles.length = 0;
      for (let i = 0; i < particleCount; i += 1) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.22,
          vy: (Math.random() - 0.5) * 0.22,
          size: Math.random() * 1.2 + 0.8,
        });
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x <= 0 || p.x >= width) p.vx *= -1;
        if (p.y <= 0 || p.y >= height) p.vy *= -1;

        if (pointer.x !== null && pointer.y !== null) {
          const dx = pointer.x - p.x;
          const dy = pointer.y - p.y;
          const dist = Math.sqrt(dx * dx + dy * dy) || 1;
          if (dist < pointer.radius) {
            const force = (pointer.radius - dist) / pointer.radius;
            p.x -= (dx / dist) * force * 0.38;
            p.y -= (dy / dist) * force * 0.38;
          }
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(233, 213, 255, 0.38)";
        ctx.fill();
      }

      for (let i = 0; i < particles.length; i += 1) {
        for (let j = i + 1; j < particles.length; j += 1) {
          const a = particles[i];
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 100) {
            const opacity = 1 - dist / 100;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(168, 85, 247, ${opacity * 0.11})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      if (pointer.x !== null && pointer.y !== null) {
        for (let i = 0; i < particles.length; i += 1) {
          const p = particles[i];
          const dx = pointer.x - p.x;
          const dy = pointer.y - p.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 110) {
            ctx.beginPath();
            ctx.moveTo(pointer.x, pointer.y);
            ctx.lineTo(p.x, p.y);
            ctx.strokeStyle = `rgba(216, 180, 254, ${(1 - dist / 110) * 0.08})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      animationFrame = window.requestAnimationFrame(draw);
    };

    const handlePointerMove = (event) => {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
    };

    const handlePointerLeave = () => {
      pointer.x = null;
      pointer.y = null;
    };

    const handleResize = () => {
      window.clearTimeout(resizeTimeout);
      resizeTimeout = window.setTimeout(() => {
        resize();
        createParticles();
      }, 80);
    };

    resize();
    createParticles();
    draw();

    window.addEventListener("resize", handleResize);
    window.addEventListener("mousemove", handlePointerMove);
    window.addEventListener("mouseleave", handlePointerLeave);

    return () => {
      window.cancelAnimationFrame(animationFrame);
      window.clearTimeout(resizeTimeout);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handlePointerMove);
      window.removeEventListener("mouseleave", handlePointerLeave);
    };
  }, []);

  return <canvas ref={canvasRef} className="pointer-events-none fixed inset-0 -z-10 opacity-55" aria-hidden="true" />;
}

function App() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [filter, setFilter] = useState("All");
  const [activeSection, setActiveSection] = useState("home");

  React.useEffect(() => {
    const observers = [];

    sectionIds.forEach((id) => {
      const section = document.getElementById(id);
      if (!section) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSection(id);
        },
        { threshold: 0.35 }
      );

      observer.observe(section);
      observers.push(observer);
    });

    return () => observers.forEach((observer) => observer.disconnect());
  }, []);

  const filteredProjects = useMemo(() => {
    if (filter === "All") return portfolio.projects;
    return portfolio.projects.filter((project) => project.category === filter);
  }, [filter]);

  const categories = ["All", ...new Set(portfolio.projects.map((p) => p.category))];

  return (
    <div className="min-h-screen scroll-smooth bg-slate-950 text-slate-100 selection:bg-fuchsia-400/30 selection:text-white">
      <NeuralBackground />
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute left-1/2 top-0 h-[30rem] w-[30rem] -translate-x-1/2 rounded-full bg-fuchsia-500/14 blur-3xl" />
        <div className="absolute right-0 top-1/3 h-[26rem] w-[26rem] rounded-full bg-violet-500/14 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-[24rem] w-[24rem] rounded-full bg-purple-500/12 blur-3xl" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:72px_72px]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(15,23,42,0.15),rgba(2,6,23,0.98)_55%)]" />
      </div>

      <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/70 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
          <a href="#home" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-fuchsia-400/20 bg-white/5 text-fuchsia-300 shadow-[0_0_30px_rgba(34,211,238,0.08)]">
              <Cpu className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-semibold tracking-wide text-white">{portfolio.shortName}</p>
              <p className="text-xs text-slate-400">Software Engineer & AI Engineer</p>
            </div>
          </a>

          <div className="hidden items-center gap-6 text-sm md:flex">
            {sectionIds.map((item) => (
              <NavLink key={item} item={item} active={activeSection === item} />
            ))}
          </div>

          <div className="hidden items-center gap-3 md:flex">
            <a
              href={portfolio.github}
              target="_blank"
              rel="noreferrer"
              className="rounded-xl border border-white/10 bg-white/5 p-2.5 text-slate-200 transition hover:border-fuchsia-300/40 hover:bg-white/10 hover:text-white"
              aria-label="GitHub"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={portfolio.linkedin}
              target="_blank"
              rel="noreferrer"
              className="rounded-xl border border-white/10 bg-white/5 p-2.5 text-slate-200 transition hover:border-fuchsia-300/40 hover:bg-white/10 hover:text-white"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-4 w-4" />
            </a>
          </div>

          <button
            className="rounded-xl border border-white/10 bg-white/5 p-2.5 md:hidden"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </nav>

        {mobileOpen && (
          <div className="border-t border-white/10 bg-slate-950/95 px-6 py-4 backdrop-blur-xl md:hidden">
            <div className="flex flex-col gap-4 text-sm">
              {sectionIds.map((item) => (
                <NavLink
                  key={item}
                  item={item}
                  active={activeSection === item}
                  onClick={() => setMobileOpen(false)}
                />
              ))}
            </div>
          </div>
        )}
      </header>

      <main>
        <section id="home" className="mx-auto max-w-7xl px-6 pb-16 pt-16 lg:px-8 lg:pb-24 lg:pt-24">
          <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_0.8fr]">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-fuchsia-400/20 bg-fuchsia-400/10 px-4 py-2 text-xs font-medium uppercase tracking-[0.22em] text-fuchsia-200">
                <Sparkles className="h-3.5 w-3.5" />
                Open to impactful engineering opportunities
              </div>

              <h1 className="max-w-4xl text-4xl font-semibold leading-tight tracking-tight text-white md:text-6xl lg:text-7xl">
                {portfolio.name}
              </h1>
              <p className="mt-5 text-lg font-medium text-fuchsia-200 md:text-2xl">{portfolio.title}</p>
              <p className="mt-5 max-w-3xl text-base leading-8 text-slate-300 md:text-lg">
                {portfolio.headline}
              </p>
              <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-400 md:text-base">
                {portfolio.intro}
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-2xl bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition hover:-translate-y-0.5"
                >
                  View Projects <ChevronRight className="h-4 w-4" />
                </a>
                <a
                  href={portfolio.cvPath}
                  className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:border-fuchsia-300/30 hover:bg-white/10"
                >
                  <Download className="h-4 w-4" /> Download CV
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-transparent px-5 py-3 text-sm font-semibold text-white transition hover:border-fuchsia-300/30 hover:bg-white/5"
                >
                  <Mail className="h-4 w-4" /> Contact Me
                </a>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={portfolio.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-slate-200 transition hover:bg-white/10"
                >
                  <Github className="h-4 w-4" /> GitHub
                </a>
                <a
                  href={portfolio.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-slate-200 transition hover:bg-white/10"
                >
                  <Linkedin className="h-4 w-4" /> LinkedIn
                </a>
              </div>

              <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {portfolio.stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-3xl border border-white/10 bg-white/5 p-5 shadow-[0_10px_60px_rgba(0,0,0,0.25)] backdrop-blur-xl"
                  >
                    <p className="text-2xl font-semibold text-white">{stat.value}</p>
                    <p className="mt-1 text-sm text-slate-400">{stat.label}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="relative mx-auto w-full max-w-md"
            >
              <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-tr from-fuchsia-400/20 via-violet-500/10 to-purple-400/20 blur-2xl" />
              <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 p-3 shadow-[0_20px_80px_rgba(2,6,23,0.55)] backdrop-blur-2xl">
                <img
                  src={portfolio.photoPath}
                  alt={`${portfolio.name} portrait`}
                  className="h-full w-full rounded-[1.5rem] object-cover"
                />
                <div className="absolute inset-x-6 bottom-6 rounded-2xl border border-white/10 bg-slate-950/60 p-4 backdrop-blur-xl">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-sm font-semibold text-white">{portfolio.shortName}</p>
                      <p className="mt-1 text-xs text-slate-300">Applied AI • Data Science • Software Engineering</p>
                    </div>
                    <div className="rounded-xl border border-fuchsia-400/20 bg-fuchsia-400/10 px-3 py-2 text-xs font-medium text-fuchsia-200">
                      Available
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <section id="about" className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-24">
          <SectionHeading
            eyebrow="About"
            title="Engineering mindset with AI ambition"
            description="Who I am and what I like to build."
          />

          <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
              className="rounded-[2rem] border border-white/10 bg-white/5 p-8 backdrop-blur-xl"
            >
              <div className="space-y-5 text-sm leading-8 text-slate-300 md:text-base">
                {portfolio.about.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </motion.div>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55 }}
              className="grid gap-5"
            >
              {[
                {
                  icon: Code2,
                  title: "Software Engineering Foundation",
                  text: "Focused on structured implementation, reusable systems, maintainable code, and product-oriented thinking.",
                },
                {
                  icon: Brain,
                  title: "Applied AI & Machine Learning",
                  text: "Experienced with data preprocessing, predictive modeling, deep learning, evaluation, and practical deployment workflows.",
                },
                {
                  icon: Layers3,
                  title: "Data-Driven Problem Solving",
                  text: "Comfortable translating raw data into dashboards, insights, and decision-support tools with measurable value.",
                },
              ].map((item) => (
                <div key={item.title} className="rounded-[2rem] border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
                  <item.icon className="mb-4 h-6 w-6 text-fuchsia-300" />
                  <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-slate-400">{item.text}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </section>

        <section id="skills" className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-24">
          <SectionHeading
            eyebrow="Skills"
            title="A balanced technical stack"
            description="The tools and languages I work with."
          />

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {Object.entries(portfolio.skills).map(([category, items], index) => {
              const icons = {
                "Programming Languages": Code2,
                Frontend: Layers3,
                Backend: Briefcase,
                Databases: Database,
                "AI / Machine Learning": Brain,
                "Data Science": BarChart3,
                "Tools & Platforms": FileText,
                "Core AI Concepts": Cpu,
              };

              const Icon = icons[category] || Code2;

              return (
                <motion.div
                  key={category}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.45, delay: index * 0.05 }}
                  className="rounded-[2rem] border border-white/10 bg-white/5 p-6 backdrop-blur-xl"
                >
                  <div className="mb-5 flex items-center gap-3">
                    <div className="rounded-2xl border border-fuchsia-400/20 bg-fuchsia-400/10 p-3 text-fuchsia-300">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-lg font-semibold text-white">{category}</h3>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {items.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full border border-white/10 bg-slate-900/80 px-3 py-2 text-xs text-slate-300 transition hover:border-fuchsia-300/30 hover:text-white"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </section>

        <section id="projects" className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-24">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              eyebrow="Projects"
              title="Proof through shipped work"
              description="Robots, apps, AI and games. Each one links to its code, screenshots and setup guide."
            />

            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setFilter(category)}
                  className={`rounded-full px-4 py-2 text-sm transition ${
                    filter === category
                      ? "bg-white text-slate-950"
                      : "border border-white/10 bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 grid gap-6 xl:grid-cols-2">
            {filteredProjects.map((project, index) => (
              <motion.article
                key={project.title}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="group rounded-[2rem] border border-white/10 bg-white/5 p-7 backdrop-blur-xl transition hover:-translate-y-1 hover:border-fuchsia-300/20"
              >
                <div className="flex flex-wrap items-center gap-3">
                  <span className="rounded-full border border-fuchsia-400/20 bg-fuchsia-400/10 px-3 py-1 text-xs font-medium uppercase tracking-[0.18em] text-fuchsia-200">
                    {project.category}
                  </span>
                  <span className="text-xs uppercase tracking-[0.2em] text-slate-500">{project.subtitle}</span>
                </div>

                <img
                  src={project.image}
                  alt=""
                  loading="lazy"
                  width="1600"
                  height="480"
                  className="mt-5 h-auto w-full rounded-2xl border border-white/10"
                />
                <h3 className="mt-5 text-2xl font-semibold text-white">{project.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-300">{project.description}</p>

                <div className="mt-5 rounded-2xl border border-white/10 bg-slate-900/60 p-4">
                  <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Problem Solved</p>
                  <p className="mt-2 text-sm leading-7 text-slate-300">{project.problem}</p>
                </div>

                <div className="mt-5">
                  <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Key Features</p>
                  <ul className="mt-3 space-y-2 text-sm text-slate-300">
                    {project.features.map((feature) => (
                      <li key={feature} className="flex gap-3">
                        <span className="mt-2 h-1.5 w-1.5 rounded-full bg-fuchsia-300" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-slate-200 transition hover:bg-white/10"
                  >
                    <Github className="h-4 w-4" /> GitHub
                  </a>
                  {project.download && (
                    <a
                      href={project.download}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-slate-200 transition hover:bg-white/10"
                    >
                      <Download className="h-4 w-4" /> Download for Windows
                    </a>
                  )}
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-slate-200 transition hover:bg-white/10"
                    >
                      <ExternalLink className="h-4 w-4" /> Live Demo
                    </a>
                  )}
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section id="journey" className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-24">
          <SectionHeading
            eyebrow="Journey"
            title="Education and experience"
            description="Where I have studied and trained."
          />

          <div className="relative mx-auto max-w-4xl">
            <div className="absolute left-4 top-0 h-full w-px bg-white/10 md:left-1/2" />
            <div className="space-y-8">
              {portfolio.experience.map((item, index) => {
                const Icon = item.type === "education" ? GraduationCap : Briefcase;
                return (
                  <motion.div
                    key={item.title}
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.5, delay: index * 0.08 }}
                    className="relative grid gap-4 md:grid-cols-2"
                  >
                    <div className={`${index % 2 === 0 ? "md:pr-10" : "md:order-2 md:pl-10"}`}>
                      <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
                        <div className="mb-4 inline-flex rounded-2xl border border-fuchsia-400/20 bg-fuchsia-400/10 p-3 text-fuchsia-300">
                          <Icon className="h-5 w-5" />
                        </div>
                        <p className="text-xs uppercase tracking-[0.2em] text-slate-500">{item.time}</p>
                        <h3 className="mt-2 text-xl font-semibold text-white">{item.title}</h3>
                        <p className="mt-1 text-sm text-fuchsia-200">{item.place}</p>
                        <ul className="mt-4 space-y-2 text-sm leading-7 text-slate-300">
                          {item.details.map((detail) => (
                            <li key={detail} className="flex gap-3">
                              <span className="mt-2 h-1.5 w-1.5 rounded-full bg-fuchsia-300" />
                              <span>{detail}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                    <div className="hidden md:block" />
                    <div className="absolute left-4 top-8 flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full border border-cyan-300/30 bg-slate-950 text-fuchsia-300 md:left-1/2">
                      <Icon className="h-4 w-4" />
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        <section id="certifications" className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-24">
          <SectionHeading
            eyebrow="Credentials"
            title="Certifications and achievements"
            description="Courses and certificates I have completed."
          />

          <div className="grid gap-6 lg:grid-cols-[1fr_0.95fr]">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
              className="rounded-[2rem] border border-white/10 bg-white/5 p-7 backdrop-blur-xl"
            >
              <div className="mb-6 flex items-center gap-3">
                <div className="rounded-2xl border border-fuchsia-400/20 bg-fuchsia-400/10 p-3 text-fuchsia-300">
                  <Award className="h-5 w-5" />
                </div>
                <h3 className="text-xl font-semibold text-white">Certifications</h3>
              </div>
              <div className="space-y-3">
                {portfolio.certifications.map((item) => (
                  <div key={item} className="rounded-2xl border border-white/10 bg-slate-900/50 p-4 text-sm text-slate-300">
                    {item}
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55 }}
              className="rounded-[2rem] border border-white/10 bg-white/5 p-7 backdrop-blur-xl"
            >
              <div className="mb-6 flex items-center gap-3">
                <div className="rounded-2xl border border-fuchsia-400/20 bg-fuchsia-400/10 p-3 text-fuchsia-300">
                  <Sparkles className="h-5 w-5" />
                </div>
                <h3 className="text-xl font-semibold text-white">Highlights</h3>
              </div>
              <div className="space-y-4">
                {portfolio.achievements.map((item) => (
                  <div key={item} className="rounded-2xl border border-white/10 bg-slate-900/50 p-5">
                    <p className="text-sm leading-7 text-slate-300">{item}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        <section id="presence" className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-24">
          <SectionHeading
            eyebrow="Presence"
            title="GitHub and coding footprint"
            description="The repositories to look at first."
          />

          <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
              className="rounded-[2rem] border border-white/10 bg-white/5 p-7 backdrop-blur-xl"
            >
              <h3 className="text-xl font-semibold text-white">Profile Links</h3>
              <div className="mt-5 space-y-4">
                <a
                  href={portfolio.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between rounded-2xl border border-white/10 bg-slate-900/60 p-4 transition hover:bg-slate-900"
                >
                  <div className="flex items-center gap-3">
                    <Github className="h-5 w-5 text-fuchsia-300" />
                    <div>
                      <p className="font-medium text-white">GitHub</p>
                      <p className="text-xs text-slate-400">Source code, projects, and repositories</p>
                    </div>
                  </div>
                  <ExternalLink className="h-4 w-4 text-slate-400" />
                </a>
                <a
                  href={portfolio.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between rounded-2xl border border-white/10 bg-slate-900/60 p-4 transition hover:bg-slate-900"
                >
                  <div className="flex items-center gap-3">
                    <Linkedin className="h-5 w-5 text-fuchsia-300" />
                    <div>
                      <p className="font-medium text-white">LinkedIn</p>
                      <p className="text-xs text-slate-400">Professional profile and network</p>
                    </div>
                  </div>
                  <ExternalLink className="h-4 w-4 text-slate-400" />
                </a>
              </div>

            </motion.div>

            <div className="grid gap-5">
              {portfolio.featuredRepos.map((repo, index) => (
                <motion.a
                  key={repo.name}
                  href={repo.link}
                  target="_blank"
                  rel="noreferrer"
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  className="rounded-[2rem] border border-white/10 bg-white/5 p-6 backdrop-blur-xl transition hover:-translate-y-1 hover:border-fuchsia-300/20"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="rounded-full border border-fuchsia-400/20 bg-fuchsia-400/10 px-3 py-1 text-xs uppercase tracking-[0.18em] text-fuchsia-200">
                      {repo.tag}
                    </span>
                    <ExternalLink className="h-4 w-4 text-slate-400" />
                  </div>
                  <h3 className="mt-4 text-xl font-semibold text-white">{repo.name}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-300">{repo.description}</p>
                </motion.a>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-24">
          <SectionHeading
            eyebrow="Contact"
            title="Let’s build something meaningful"
            description="Have a question, an idea or a role in mind? Send me a message."
          />

          <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
              className="rounded-[2rem] border border-white/10 bg-white/5 p-7 backdrop-blur-xl"
            >
              <h3 className="text-xl font-semibold text-white">Contact Information</h3>
              <div className="mt-6 space-y-4 text-sm text-slate-300">
                <div className="flex items-start gap-3 rounded-2xl border border-white/10 bg-slate-900/60 p-4">
                  <Mail className="mt-0.5 h-5 w-5 text-fuchsia-300" />
                  <div>
                    <p className="font-medium text-white">Email</p>
                    <a href={`mailto:${portfolio.email}`} className="text-slate-300 hover:text-white">
                      {portfolio.email}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3 rounded-2xl border border-white/10 bg-slate-900/60 p-4">
                  <Phone className="mt-0.5 h-5 w-5 text-fuchsia-300" />
                  <div>
                    <p className="font-medium text-white">Phone</p>
                    <a href={`tel:${portfolio.phone}`} className="text-slate-300 hover:text-white">
                      {portfolio.phone}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3 rounded-2xl border border-white/10 bg-slate-900/60 p-4">
                  <MapPin className="mt-0.5 h-5 w-5 text-fuchsia-300" />
                  <div>
                    <p className="font-medium text-white">Location</p>
                    <p>{portfolio.location}</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.form
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55 }}
              className="rounded-[2rem] border border-white/10 bg-white/5 p-7 backdrop-blur-xl"
              onSubmit={(e) => {
                e.preventDefault();
                const form = new FormData(e.currentTarget);
                const subject = form.get("subject") || "Message from your portfolio";
                const body = `${form.get("message")}\n\n${form.get("name")}\n${form.get("email")}`;
                window.location.href = `mailto:${portfolio.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
              }}
            >
              <h3 className="text-xl font-semibold text-white">Send a Message</h3>
              <p className="mt-2 text-sm leading-7 text-slate-400">
                This button opens your email app.
              </p>

              <div className="mt-6 grid gap-4 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm text-slate-300">Your Name</label>
                  <input
                    type="text"
                    name="name"
                    aria-label="Your name"
                    placeholder="John Doe"
                    className="w-full rounded-2xl border border-white/10 bg-slate-900/70 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-fuchsia-300/40"
                  />
                </div>
                <div>
                  <label className="mb-2 block text-sm text-slate-300">Your Email</label>
                  <input
                    type="email"
                    name="email"
                    aria-label="Your email"
                    placeholder="john@example.com"
                    className="w-full rounded-2xl border border-white/10 bg-slate-900/70 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-fuchsia-300/40"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label className="mb-2 block text-sm text-slate-300">Subject</label>
                <input
                  type="text"
                  name="subject"
                    aria-label="Subject"
                    placeholder="Opportunity / Collaboration"
                  className="w-full rounded-2xl border border-white/10 bg-slate-900/70 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-fuchsia-300/40"
                />
              </div>

              <div className="mt-4">
                <label className="mb-2 block text-sm text-slate-300">Message</label>
                <textarea
                  rows={6}
                  name="message"
                    aria-label="Message"
                    placeholder="Tell me about your project, role, or opportunity..."
                  className="w-full rounded-2xl border border-white/10 bg-slate-900/70 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-fuchsia-300/40"
                />
              </div>

              <button
                type="submit"
                className="mt-5 inline-flex items-center gap-2 rounded-2xl bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition hover:-translate-y-0.5"
              >
                <Mail className="h-4 w-4" /> Send Message
              </button>
            </motion.form>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-slate-950/80">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-8 text-sm text-slate-400 md:flex-row md:items-center md:justify-between lg:px-8">
          <p>© {new Date().getFullYear()} {portfolio.shortName}.</p>
          <div className="flex items-center gap-4">
            <a href={portfolio.github} target="_blank" rel="noreferrer" className="hover:text-white">GitHub</a>
            <a href={portfolio.linkedin} target="_blank" rel="noreferrer" className="hover:text-white">LinkedIn</a>
            <a href={`mailto:${portfolio.email}`} className="hover:text-white">Email</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
