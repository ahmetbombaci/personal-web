"use client";

import { useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  Github,
  Linkedin,
  Mail,
  MapPin,
  Code2,
  Database,
  Cloud,
  Brain,
  Shield,
  Users,
  Bike,
  Trophy,
  Gamepad2,
  Cpu,
  Layers,
  Server,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import ScrollProgress from "./components/ScrollProgress";
import AnimatedNumber from "./components/AnimatedNumber";
import RadialGauge from "./components/RadialGauge";
import MagneticButton from "./components/MagneticButton";

// Navigation Component
function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [logoClicks, setLogoClicks] = useState(0);
  const [showEasterEgg, setShowEasterEgg] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      // Detect active section
      const sections = ["about", "expertise", "experience", "skills", "contact"];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetBottom = offsetTop + element.offsetHeight;

          if (scrollPosition >= offsetTop && scrollPosition < offsetBottom) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Konami Code Easter Egg
  useEffect(() => {
    const konamiCode = [
      "ArrowUp",
      "ArrowUp",
      "ArrowDown",
      "ArrowDown",
      "ArrowLeft",
      "ArrowRight",
      "ArrowLeft",
      "ArrowRight",
      "b",
      "a",
    ];
    let konamiIndex = 0;

    const handleKeyDown = (e) => {
      if (e.key === konamiCode[konamiIndex]) {
        konamiIndex++;
        if (konamiIndex === konamiCode.length) {
          setShowEasterEgg(true);
          setTimeout(() => setShowEasterEgg(false), 3000);
          konamiIndex = 0;
        }
      } else {
        konamiIndex = 0;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const handleLogoClick = () => {
    const newCount = logoClicks + 1;
    setLogoClicks(newCount);

    if (newCount === 5) {
      alert("🎉 You found the secret! You've clicked the logo 5 times!");
      setLogoClicks(0);
    }
  };

  const navItems = ["About", "Expertise", "Experience", "Skills", "Contact"];

  return (
    <nav
      role="navigation"
      aria-label="Main navigation"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        padding: "1rem 2rem",
        background: scrolled ? "rgba(255, 255, 255, 0.95)" : "transparent",
        backdropFilter: scrolled ? "blur(10px)" : "none",
        borderBottom: scrolled ? "1px solid var(--border-color)" : "none",
        transition: "all 0.3s ease",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <motion.a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            handleLogoClick();
          }}
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "1.5rem",
            fontWeight: 700,
            color: "var(--text-primary)",
            textDecoration: "none",
            cursor: "pointer",
            position: "relative",
          }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Ahmet Bombaci
          {logoClicks > 0 && logoClicks < 5 && (
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              style={{
                position: "absolute",
                top: "-8px",
                right: "-12px",
                background: "var(--accent-primary)",
                color: "white",
                borderRadius: "50%",
                width: "20px",
                height: "20px",
                fontSize: "0.7rem",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: "Inter",
              }}
            >
              {logoClicks}
            </motion.span>
          )}
        </motion.a>

        {/* Konami Code Easter Egg */}
        {showEasterEgg && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            style={{
              position: "fixed",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              background: "var(--accent-primary)",
              color: "white",
              padding: "2rem 3rem",
              borderRadius: "12px",
              fontSize: "1.5rem",
              fontWeight: 700,
              zIndex: 1001,
              boxShadow: "var(--shadow-lg)",
              textAlign: "center",
            }}
          >
            🎮 Konami Code Activated! 🎮
            <div style={{ fontSize: "1rem", marginTop: "0.5rem" }}>
              You're a true gamer!
            </div>
          </motion.div>
        )}

        {/* Desktop Navigation */}
        <div style={{ display: "flex", gap: "2rem", alignItems: "center" }}>
          {navItems.map((item) => {
            const isActive = activeSection === item.toLowerCase();
            return (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                style={{
                  color: isActive ? "var(--accent-primary)" : "var(--text-secondary)",
                  textDecoration: "none",
                  fontSize: "0.9rem",
                  fontWeight: isActive ? 600 : 500,
                  transition: "all 0.2s ease",
                  position: "relative",
                  paddingBottom: "0.25rem",
                }}
                onMouseEnter={(e) =>
                  (e.target.style.color = "var(--accent-primary)")
                }
                onMouseLeave={(e) => {
                  if (!isActive) {
                    e.target.style.color = "var(--text-secondary)";
                  }
                }}
              >
                {item}
                {isActive && (
                  <motion.div
                    layoutId="activeSection"
                    style={{
                      position: "absolute",
                      bottom: 0,
                      left: 0,
                      right: 0,
                      height: "2px",
                      background: "var(--accent-primary)",
                    }}
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </a>
            );
          })}
        </div>

        {/* Mobile Menu Button */}
        <motion.button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileMenuOpen}
          style={{
            display: "none",
            background: "none",
            border: "none",
            color: "var(--text-primary)",
            cursor: "pointer",
            padding: "0.5rem",
          }}
          whileTap={{ scale: 0.9 }}
          className="mobile-menu-btn"
        >
          <motion.div
            animate={mobileMenuOpen ? "open" : "closed"}
            style={{ display: "flex", flexDirection: "column", gap: "4px" }}
          >
            <motion.div
              variants={{
                closed: { rotate: 0, y: 0 },
                open: { rotate: 45, y: 8 },
              }}
              style={{
                width: "24px",
                height: "2px",
                background: "var(--text-primary)",
              }}
            />
            <motion.div
              variants={{
                closed: { opacity: 1 },
                open: { opacity: 0 },
              }}
              style={{
                width: "24px",
                height: "2px",
                background: "var(--text-primary)",
              }}
            />
            <motion.div
              variants={{
                closed: { rotate: 0, y: 0 },
                open: { rotate: -45, y: -8 },
              }}
              style={{
                width: "24px",
                height: "2px",
                background: "var(--text-primary)",
              }}
            />
          </motion.div>
        </motion.button>
      </div>

      {/* Mobile Menu Overlay */}
      <motion.div
        initial={false}
        animate={{
          opacity: mobileMenuOpen ? 1 : 0,
          pointerEvents: mobileMenuOpen ? "auto" : "none",
        }}
        transition={{ duration: 0.3 }}
        style={{
          position: "fixed",
          top: "70px",
          left: 0,
          right: 0,
          bottom: 0,
          background: "rgba(255, 255, 255, 0.98)",
          backdropFilter: "blur(10px)",
          zIndex: 99,
          display: "none",
        }}
        className="mobile-menu-overlay"
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            padding: "2rem",
            gap: "1.5rem",
          }}
        >
          {navItems.map((item, i) => (
            <motion.a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={() => setMobileMenuOpen(false)}
              initial={{ opacity: 0, x: -20 }}
              animate={{
                opacity: mobileMenuOpen ? 1 : 0,
                x: mobileMenuOpen ? 0 : -20,
              }}
              transition={{ duration: 0.3, delay: i * 0.1 }}
              style={{
                fontSize: "1.5rem",
                fontWeight: 600,
                color:
                  activeSection === item.toLowerCase()
                    ? "var(--accent-primary)"
                    : "var(--text-primary)",
                textDecoration: "none",
              }}
            >
              {item}
            </motion.a>
          ))}
        </div>
      </motion.div>
    </nav>
  );
}

// Hero Section
function Hero() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const { scrollY } = useScroll();
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) / 20;
    const y = (e.clientY - rect.top - rect.height / 2) / 20;
    setMousePosition({ x, y });
  };

  const handleMouseLeave = () => {
    setMousePosition({ x: 0, y: 0 });
  };

  const words = ["Ahmet", "Bombaci"];

  return (
    <section
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
      }}
    >
      <motion.div style={{ opacity }} className="container">
        <div
          className="hero-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "4rem",
            alignItems: "center",
            paddingTop: "80px",
            maxWidth: "1100px",
            margin: "0 auto",
          }}
        >
          {/* Left side - Text */}
          <div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              style={{
                fontSize: "0.875rem",
                color: "var(--accent-primary)",
                marginBottom: "1.5rem",
                fontWeight: 600,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
              }}
            >
              Senior Software Engineer at Zoro (Grainger)
            </motion.p>

            <h1
              style={{
                fontSize: "clamp(2.5rem, 5vw, 4rem)",
                marginBottom: "1.5rem",
                fontWeight: 800,
                lineHeight: 1.1,
              }}
            >
              {words.map((word, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 + i * 0.1 }}
                  style={{
                    display: "inline-block",
                    marginRight: i === 0 ? "0.5rem" : 0,
                  }}
                >
                  {word}
                </motion.span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              style={{
                fontSize: "1.15rem",
                color: "var(--text-secondary)",
                marginBottom: "2rem",
                lineHeight: 1.7,
              }}
            >
              Building scalable APIs, data pipelines, and AI-powered tools for
              e-commerce.
              <AnimatedNumber value={15} suffix="+" prefix=" " /> years of
              experience delivering high-impact solutions.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              style={{
                display: "flex",
                gap: "1rem",
                flexWrap: "wrap",
                marginBottom: "2rem",
              }}
            >
              <motion.a
                href="#contact"
                className="btn btn-primary"
                whileHover={{ scale: 1.05, boxShadow: "var(--shadow-md)" }}
                whileTap={{ scale: 0.95 }}
              >
                <Mail size={18} />
                Get in Touch
              </motion.a>
              <motion.a
                href="https://github.com/ahmetbombaci/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Github size={18} />
                GitHub
              </motion.a>
              <motion.a
                href="https://www.linkedin.com/in/ahmet-bombaci/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Linkedin size={18} />
                LinkedIn
              </motion.a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
                color: "var(--text-muted)",
                fontSize: "0.95rem",
              }}
            >
              <MapPin size={16} />
              Chicago, IL
            </motion.div>
          </div>

          {/* Right side - Photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <motion.div
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              animate={{
                rotateX: mousePosition.y,
                rotateY: mousePosition.x,
              }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              style={{
                width: "350px",
                height: "350px",
                borderRadius: "50%",
                overflow: "hidden",
                border: "3px solid var(--border-color)",
                boxShadow: "0 4px 20px rgba(0, 0, 0, 0.08)",
                transformStyle: "preserve-3d",
                cursor: "pointer",
              }}
            >
              <img
                src="/profile.jpg"
                alt="Ahmet Bombaci"
                loading="eager"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                }}
              />
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}

// About Section
function About() {
  return (
    <section
      id="about"
      style={{ background: "var(--bg-secondary)", position: "relative" }}
    >
      <div className="container">
        <div style={{ textAlign: "center", marginBottom: "3rem" }}>
          <p className="section-label">About Me</p>
          <h2
            style={{ fontSize: "clamp(2rem, 4vw, 3rem)", marginBottom: "2rem" }}
          >
            Good Systems Make Hard Things Look Easy
          </h2>
        </div>

        <div
          className="about-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "2fr 1fr",
            gap: "4rem",
            alignItems: "start",
          }}
        >
          <div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              style={{
                fontSize: "1.15rem",
                color: "var(--text-secondary)",
                marginBottom: "1.5rem",
                lineHeight: 1.8,
              }}
            >
              I'm a Senior Software Engineer at{" "}
              <strong style={{ color: "var(--accent-primary)" }}>
                Zoro (Grainger)
              </strong>
              , where I build APIs and data pipelines for AI-powered e-commerce
              and improve production reliability. I own design reviews and work
              across teams to help engineers resolve development bottlenecks.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              style={{
                fontSize: "1.15rem",
                color: "var(--text-secondary)",
                marginBottom: "1.5rem",
                lineHeight: 1.8,
              }}
            >
              My background includes processing{" "}
              <strong style={{ color: "var(--accent-primary)" }}>
                <AnimatedNumber value={1} suffix="M+" />
              </strong>{" "}
              daily healthcare transactions at{" "}
              <strong style={{ color: "var(--text-primary)" }}>
                Collective Health
              </strong>{" "}
              and building{" "}
              <strong style={{ color: "var(--accent-primary)" }}>
                <AnimatedNumber value={10} suffix="K+" />
              </strong>{" "}
              TPS reservation systems at{" "}
              <strong style={{ color: "var(--text-primary)" }}>Amadeus</strong>.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              style={{
                fontSize: "1.15rem",
                color: "var(--text-secondary)",
                lineHeight: 1.8,
              }}
            >
              Through{" "}
              <strong style={{ color: "var(--accent-primary)" }}>AI46</strong>,
              I build RAG pipelines and human-in-the-loop workflows for
              compliance-critical applications.
            </motion.p>
          </div>

          <div>
            <div className="card" style={{ padding: "2rem" }}>
              <h3
                style={{
                  fontSize: "0.875rem",
                  color: "var(--text-muted)",
                  marginBottom: "1.5rem",
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                  fontWeight: 600,
                }}
              >
                Quick Facts
              </h3>

              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "1.25rem",
                }}
              >
                {[
                  {
                    icon: <Code2 size={20} />,
                    label: "Experience",
                    value: "15+ Years",
                  },
                  {
                    icon: <MapPin size={20} />,
                    label: "Location",
                    value: "Chicago, IL",
                  },
                  {
                    icon: <Shield size={20} />,
                    label: "Specialty",
                    value: "Healthcare & Compliance",
                  },
                  {
                    icon: <Brain size={20} />,
                    label: "Current Focus",
                    value: "GenAI / LLMs",
                  },
                ].map((item, i) => (
                  <div
                    key={i}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "1rem",
                    }}
                  >
                    <div style={{ color: "var(--accent-primary)" }}>
                      {item.icon}
                    </div>
                    <div>
                      <div
                        style={{
                          fontSize: "0.8rem",
                          color: "var(--text-muted)",
                        }}
                      >
                        {item.label}
                      </div>
                      <div style={{ fontWeight: 600 }}>{item.value}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div
                style={{
                  marginTop: "2rem",
                  paddingTop: "1.5rem",
                  borderTop: "1px solid var(--border-color)",
                }}
              >
                <h4
                  style={{
                    fontSize: "0.8rem",
                    color: "var(--text-muted)",
                    marginBottom: "1rem",
                    textTransform: "uppercase",
                    letterSpacing: "0.05em",
                    fontWeight: 600,
                  }}
                >
                  Outside of Code
                </h4>
                <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.5rem",
                      color: "var(--text-secondary)",
                      fontSize: "0.9rem",
                    }}
                  >
                    <motion.div
                      whileHover={{
                        rotate: [0, -10, 10, -10, 0],
                        transition: { duration: 0.5 },
                      }}
                    >
                      <Trophy
                        size={16}
                        style={{ color: "var(--accent-primary)" }}
                      />
                    </motion.div>
                    Chess
                  </div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.5rem",
                      color: "var(--text-secondary)",
                      fontSize: "0.9rem",
                    }}
                  >
                    <motion.div
                      whileHover={{
                        y: [0, -8, 0, -5, 0],
                        transition: { duration: 0.6, repeat: 2 },
                      }}
                    >
                      <Gamepad2
                        size={16}
                        style={{ color: "var(--accent-primary)" }}
                      />
                    </motion.div>
                    Basketball
                  </div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.5rem",
                      color: "var(--text-secondary)",
                      fontSize: "0.9rem",
                    }}
                  >
                    <motion.div
                      whileHover={{
                        x: [0, 10, 0],
                        rotate: [0, 360],
                        transition: { duration: 0.8 },
                      }}
                    >
                      <Bike
                        size={16}
                        style={{ color: "var(--accent-primary)" }}
                      />
                    </motion.div>
                    Cycling
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Expertise Section
function Expertise() {
  const expertiseAreas = [
    {
      icon: <Shield size={32} />,
      title: "Healthcare & Compliance",
      description:
        "6.5 years building HIPAA-compliant healthcare platforms. Deep expertise in EDI standards (834, 835, 837), claims processing, and regulatory requirements.",
      tags: ["HIPAA", "EDI Standards", "Audit Trails", "PHI Protection"],
    },
    {
      icon: <Brain size={32} />,
      title: "AI/ML & GenAI",
      description:
        "Building production RAG pipelines, evaluating LLM providers, and designing human-in-the-loop workflows. Focus on accuracy-critical applications.",
      tags: ["LangChain", "RAG Pipelines", "LLM Evaluation", "Vertex AI"],
    },
    {
      icon: <Server size={32} />,
      title: "Distributed Systems",
      description:
        "Architecting high-throughput systems handling 10,000+ TPS. Experience with Kafka migrations, database partitioning, and real-time data processing.",
      tags: ["Kafka", "Microservices", "10K+ TPS", "Event-Driven"],
    },
    {
      icon: <Users size={32} />,
      title: "Technical Leadership",
      description:
        "Leading architecture decisions, mentoring engineers, and driving engineering excellence. Building teams that ship reliable, maintainable systems.",
      tags: ["Architecture", "Mentorship", "Code Reviews", "Best Practices"],
    },
  ];

  return (
    <section id="expertise">
      <div className="container">
        <div style={{ textAlign: "center", marginBottom: "4rem" }}>
          <p className="section-label">Expertise</p>
          <h2 style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}>
            What I Specialize In
          </h2>
        </div>

        <div
          className="expertise-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            gap: "2rem",
          }}
        >
          {expertiseAreas.map((area, i) => (
            <motion.div
              key={i}
              className="card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{
                y: -8,
                boxShadow: "var(--shadow-lg)",
                transition: { duration: 0.3 },
              }}
              style={{ padding: "2rem", cursor: "pointer" }}
            >
              <motion.div
                whileHover={{
                  scale: [1, 1.1, 1],
                  rotate: [0, 5, -5, 0],
                }}
                transition={{ duration: 0.5 }}
                style={{
                  color: "var(--accent-primary)",
                  marginBottom: "1.5rem",
                  display: "inline-flex",
                  padding: "0.75rem",
                  background: "var(--accent-light)",
                  borderRadius: "8px",
                }}
              >
                {area.icon}
              </motion.div>

              <h3 style={{ fontSize: "1.4rem", marginBottom: "1rem" }}>
                {area.title}
              </h3>

              <p
                style={{
                  color: "var(--text-secondary)",
                  marginBottom: "1.5rem",
                  lineHeight: 1.7,
                }}
              >
                {area.description}
              </p>

              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                {area.tags.map((tag, j) => (
                  <motion.span
                    key={j}
                    className="tech-badge"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: 0.2 + j * 0.05 }}
                    whileHover={{ scale: 1.05 }}
                    style={{
                      fontSize: "0.8rem",
                      padding: "0.4rem 0.8rem",
                    }}
                  >
                    {tag}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Experience Section
function Experience() {
  const [expandedCard, setExpandedCard] = useState(null);

  const toggleCard = (index) => {
    setExpandedCard(expandedCard === index ? null : index);
  };

  const experiences = [
    {
      company: "Zoro (Grainger)",
      role: "Senior Software Engineer",
      period: "March 2026 – Present",
      description:
        "Build e-commerce APIs and data pipelines, own design reviews, and help engineers across teams resolve development bottlenecks.",
      highlights: [
        "Published 1,000+ industry pages with AI-powered SEO content backed by Django APIs, PostgreSQL data models, and Airflow pipelines using BigQuery.",
        "Improved organic traffic by approximately 20% with NLP-based keyword pluralization.",
        "Migrated seven repositories to team-owned infrastructure with Terraform, Terragrunt, and Spacelift in collaboration with three engineering teams.",
      ],
      expandedDetails: {
        techStack: [
          "Python", "Django", "FastAPI", "Node.js", "TypeScript", "PostgreSQL",
          "BigQuery", "GCP", "Terraform", "Airflow", "Gemini", "Vue.js",
        ],
        achievements: [
          "Resolved Google Cloud Run memory leaks and fixed longstanding production defects.",
          "Developing Review Synth, an AI-powered review summarization system using Gemini, Cloud Tasks, PostgreSQL, and asynchronous workers.",
        ],
      },
    },
    {
      company: "AI46",
      role: "Founder & GenAI Consultant",
      period: "2025 – Present",
      location: "Chicago, IL",
      description:
        "Building RAG pipelines for document processing and compliance automation. Evaluating LLM providers for enterprise use cases.",
      highlights: [
        <>Built production RAG pipelines reducing document review time by <strong style={{ color: "var(--accent-primary)" }}><AnimatedNumber value={70} suffix="%" /></strong></>,
        "Implemented human-in-the-loop validation for compliance-critical decisions",
        "Created evaluation frameworks for hallucination detection and mitigation",
      ],
      expandedDetails: {
        techStack: ["Python", "LangChain", "OpenAI API", "Anthropic Claude", "Vector DBs", "FastAPI"],
        achievements: [
          "Designed RAG architecture with 95% accuracy in document retrieval",
          "Built custom evaluation suite for LLM response quality",
          "Implemented cost-optimization strategies reducing API costs by 60%",
        ],
      },
    },
    {
      company: "Collective Health",
      role: "Staff Software Engineer",
      period: "2018 – 2025",
      location: "Chicago, IL",
      duration: "6.5 years",
      description: (
        <>
          Built healthcare data platforms processing{" "}
          <strong style={{ color: "var(--accent-primary)" }}>
            <AnimatedNumber value={1} suffix="M+" />
          </strong>{" "}
          eligibility and claims records daily with{" "}
          <strong style={{ color: "var(--accent-primary)" }}>
            <AnimatedNumber value={99.9} decimals={1} suffix="%" />
          </strong>{" "}
          accuracy.
        </>
      ),
      highlights: [
        "Led RabbitMQ-to-Kafka migration with zero downtime",
        "Designed HIPAA-compliant systems with comprehensive audit trails",
        <>Integrated with <strong style={{ color: "var(--accent-primary)" }}><AnimatedNumber value={10} suffix="+" /></strong> external healthcare vendors</>,
        "Built production AI/ML solution using Vertex AI for intelligent search",
      ],
      expandedDetails: {
        techStack: ["Java", "Spring Boot", "Kafka", "PostgreSQL", "AWS", "Vertex AI", "Python"],
        achievements: [
          "Architected microservices handling EDI 834/835/837 transactions",
          "Reduced data processing latency from minutes to seconds",
          "Mentored 5+ engineers on system design and best practices",
        ],
      },
    },
    {
      company: "United Airlines",
      role: "Senior Developer / Team Lead",
      period: "2017 – 2018",
      location: "Chicago, IL",
      description:
        "Led team building enterprise applications and high-throughput notification systems.",
      highlights: [
        <>Designed platform processing <strong style={{ color: "var(--accent-primary)" }}><AnimatedNumber value={300} suffix="K+" /></strong> operational messages daily</>,
        "Built RESTful APIs integrating multiple enterprise systems",
        "Implemented MongoDB schemas optimized for high-read workloads",
      ],
      expandedDetails: {
        techStack: ["Java", "Spring Boot", "MongoDB", "Kafka", "AWS", "Docker"],
        achievements: [
          "Led team of 4 engineers through full SDLC",
          "Designed notification system with 99.95% delivery rate",
          "Implemented caching strategies reducing database load by 70%",
        ],
      },
    },
    {
      company: "Amadeus IT Services",
      role: "Software Development Manager",
      period: "2013 – 2016",
      location: "London, UK",
      duration: "3.5 years",
      description:
        "Led teams building ultra-low-latency reservation and payment systems for major airlines.",
      highlights: [
        <>Built systems handling <strong style={{ color: "var(--accent-primary)" }}><AnimatedNumber value={10000} /></strong>+ TPS for mission-critical operations</>,
        "Integrated payment gateway APIs with PCI compliance",
        "Delivered Star Alliance integration across international teams",
        "Designed distributed systems spanning multiple data centers",
      ],
      expandedDetails: {
        techStack: ["Java", "Oracle", "Distributed Systems", "SOAP/REST", "Load Balancing"],
        achievements: [
          "Managed team of 8 engineers across London and Nice offices",
          "Achieved 99.99% uptime for payment processing systems",
          "Reduced average response time from 200ms to 50ms",
        ],
      },
    },
  ];

  return (
    <section id="experience" style={{ background: "var(--bg-secondary)" }}>
      <div className="container">
        <div style={{ textAlign: "center", marginBottom: "3rem" }}>
          <p className="section-label">Experience</p>
          <h2
            style={{ fontSize: "clamp(2rem, 4vw, 3rem)", marginBottom: "3rem" }}
          >
            Career Timeline
          </h2>
        </div>

        <div style={{ maxWidth: "900px", margin: "0 auto" }}>
          {experiences.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              style={{
                marginBottom: "2.5rem",
              }}
            >
              <motion.div
                className="card"
                style={{ padding: "2rem", cursor: "pointer" }}
                whileHover={{
                  y: -8,
                  boxShadow: "var(--shadow-lg)",
                  transition: { duration: 0.3 },
                }}
                onClick={() => toggleCard(i)}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    marginBottom: "1rem",
                    flexWrap: "wrap",
                    gap: "1rem",
                  }}
                >
                  <div>
                    <h3 style={{ fontSize: "1.4rem", marginBottom: "0.25rem" }}>
                      {exp.company}
                    </h3>
                    <p
                      style={{
                        color: "var(--accent-primary)",
                        fontWeight: 600,
                      }}
                    >
                      {exp.role}
                    </p>
                  </div>
                  <div style={{ textAlign: "right", display: "flex", gap: "1rem", alignItems: "flex-start" }}>
                    <div>
                      <div
                        style={{
                          fontSize: "0.9rem",
                          color: "var(--text-secondary)",
                          fontWeight: 500,
                        }}
                      >
                        {exp.period}
                      </div>
                      {exp.location && (
                        <div
                          style={{
                            fontSize: "0.85rem",
                            color: "var(--text-muted)",
                            display: "flex",
                            alignItems: "center",
                            gap: "0.5rem",
                            justifyContent: "flex-end",
                          }}
                        >
                          <MapPin size={14} />
                          {exp.location}
                          {exp.duration && ` · ${exp.duration}`}
                        </div>
                      )}
                    </div>
                    <motion.div
                      animate={{ rotate: expandedCard === i ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                      style={{ color: "var(--accent-primary)" }}
                    >
                      <ChevronDown size={24} />
                    </motion.div>
                  </div>
                </div>

                <p
                  style={{
                    color: "var(--text-secondary)",
                    marginBottom: "1rem",
                    lineHeight: 1.7,
                  }}
                >
                  {exp.description}
                </p>

                <ul
                  style={{
                    listStyle: "none",
                    display: "flex",
                    flexDirection: "column",
                    gap: "0.5rem",
                  }}
                >
                  {exp.highlights.map((highlight, j) => (
                    <motion.li
                      key={j}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: 0.05 * j }}
                      style={{
                        display: "flex",
                        alignItems: "flex-start",
                        gap: "0.75rem",
                        color: "var(--text-secondary)",
                        fontSize: "0.95rem",
                      }}
                    >
                      <span
                        style={{
                          color: "var(--accent-primary)",
                          marginTop: "0.3rem",
                          fontWeight: "bold",
                        }}
                      >
                        •
                      </span>
                      {highlight}
                    </motion.li>
                  ))}
                </ul>

                {/* Expanded Details */}
                <motion.div
                  initial={false}
                  animate={{
                    height: expandedCard === i ? "auto" : 0,
                    opacity: expandedCard === i ? 1 : 0,
                  }}
                  transition={{ duration: 0.3 }}
                  style={{ overflow: "hidden" }}
                >
                  {exp.expandedDetails && (
                    <div style={{ marginTop: "1.5rem", paddingTop: "1.5rem", borderTop: "1px solid var(--border-color)" }}>
                      <div style={{ marginBottom: "1.5rem" }}>
                        <h4 style={{ fontSize: "0.9rem", fontWeight: 600, marginBottom: "0.75rem", color: "var(--text-primary)" }}>
                          Tech Stack
                        </h4>
                        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                          {exp.expandedDetails.techStack.map((tech, k) => (
                            <span key={k} className="tech-badge" style={{ fontSize: "0.8rem", padding: "0.4rem 0.8rem" }}>
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div>
                        <h4 style={{ fontSize: "0.9rem", fontWeight: 600, marginBottom: "0.75rem", color: "var(--text-primary)" }}>
                          Additional Achievements
                        </h4>
                        <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                          {exp.expandedDetails.achievements.map((achievement, k) => (
                            <li key={k} style={{ display: "flex", alignItems: "flex-start", gap: "0.75rem", color: "var(--text-secondary)", fontSize: "0.95rem" }}>
                              <span style={{ color: "var(--accent-primary)", marginTop: "0.3rem", fontWeight: "bold" }}>•</span>
                              {achievement}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}
                </motion.div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Skills Section
function Skills() {
  const skillCategories = [
    {
      title: "Languages",
      icon: <Code2 size={20} />,
      skills: ["Python", "TypeScript", "Java", "JavaScript", "Kotlin", "SQL"],
    },
    {
      title: "Frameworks",
      icon: <Layers size={20} />,
      skills: [
        "Django",
        "FastAPI",
        "Node.js",
        "Vue.js",
        "Spring Boot",
        "NestJS",
        "React",
        "Next.js",
        "LangChain",
      ],
    },
    {
      title: "Data & Messaging",
      icon: <Database size={20} />,
      skills: [
        "PostgreSQL",
        "BigQuery",
        "Airflow",
        "MongoDB",
        "Kafka",
        "Redis",
        "Elasticsearch",
        "Databricks",
      ],
    },
    {
      title: "Cloud & DevOps",
      icon: <Cloud size={20} />,
      skills: [
        "GCP",
        "Cloud Run",
        "Cloud Tasks",
        "Terraform",
        "Terragrunt",
        "Spacelift",
        "AWS",
        "Kubernetes",
        "Docker",
        "CI/CD",
        "Prometheus",
      ],
    },
    {
      title: "AI/ML",
      icon: <Brain size={20} />,
      skills: [
        "Gemini",
        "NLP",
        "LangChain",
        "RAG Pipelines",
        "Vertex AI",
        "Vector DBs",
        "LLM APIs",
        "Embeddings",
      ],
    },
    {
      title: "Architecture",
      icon: <Cpu size={20} />,
      skills: [
        "Microservices",
        "Event-Driven",
        "REST APIs",
        "System Design",
        "HIPAA",
        "PCI",
      ],
    },
  ];

  return (
    <section id="skills">
      <div className="container">
        <div style={{ textAlign: "center", marginBottom: "4rem" }}>
          <p className="section-label">Tech Stack</p>
          <h2 style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}>
            Tools & Technologies
          </h2>
        </div>

        <div
          className="skills-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "1.5rem",
          }}
        >
          {skillCategories.map((category, i) => (
            <motion.div
              key={i}
              className="card"
              style={{ padding: "1.5rem", cursor: "pointer" }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              whileHover={{
                y: -4,
                boxShadow: "var(--shadow-md)",
                transition: { duration: 0.2 },
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.75rem",
                  marginBottom: "1rem",
                  color: "var(--accent-primary)",
                }}
              >
                <motion.div
                  whileHover={{
                    scale: 1.1,
                    rotate: 5,
                    transition: { duration: 0.3 },
                  }}
                >
                  {category.icon}
                </motion.div>
                <h3
                  style={{
                    fontSize: "1rem",
                    fontWeight: 600,
                  }}
                >
                  {category.title}
                </h3>
              </div>

              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                {category.skills.map((skill, j) => (
                  <motion.span
                    key={j}
                    className="tech-badge"
                    style={{ fontSize: "0.8rem", padding: "0.4rem 0.8rem" }}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: 0.1 + j * 0.03 }}
                    whileHover={{ scale: 1.05 }}
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Education row */}
        <motion.div
          style={{ marginTop: "3rem" }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <motion.div
            className="card"
            style={{
              padding: "2rem",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: "2rem",
            }}
            whileHover={{
              y: -4,
              boxShadow: "var(--shadow-md)",
              transition: { duration: 0.2 },
            }}
          >
            <div>
              <h3
                style={{
                  fontSize: "0.875rem",
                  color: "var(--text-muted)",
                  marginBottom: "1rem",
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                  fontWeight: 600,
                }}
              >
                Education & Certifications
              </h3>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "2rem" }}>
                <div>
                  <p style={{ fontWeight: 600, marginBottom: "0.25rem" }}>
                    MS & BSc in Computer Engineering
                  </p>
                  <p
                    style={{
                      color: "var(--text-secondary)",
                      fontSize: "0.9rem",
                    }}
                  >
                    Boğaziçi University, Istanbul —{" "}
                    <span
                      style={{
                        color: "var(--accent-primary)",
                        fontWeight: 600,
                      }}
                    >
                      99th percentile nationally
                    </span>
                  </p>
                </div>
                <div>
                  <p style={{ fontWeight: 600, marginBottom: "0.25rem" }}>
                    AWS Certified Solutions Architect
                  </p>
                  <p
                    style={{
                      color: "var(--text-secondary)",
                      fontSize: "0.9rem",
                    }}
                  >
                    Amazon Web Services
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

// Core Proficiency Section (with RadialGauges)
function CoreProficiency() {
  const coreSkills = [
    { skill: "Backend Architecture", level: 95 },
    { skill: "System Design", level: 92 },
    { skill: "GenAI & LLMs", level: 88 },
    { skill: "Healthcare Tech", level: 90 },
    { skill: "Distributed Systems", level: 85 },
    { skill: "Team Leadership", level: 87 },
  ];

  return (
    <section style={{ background: "var(--bg-secondary)" }}>
      <div className="container">
        <div style={{ textAlign: "center", marginBottom: "4rem" }}>
          <p className="section-label">Core Proficiency</p>
          <h2 style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}>
            Where I Excel
          </h2>
        </div>

        <div
          className="proficiency-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
            gap: "3rem",
            maxWidth: "900px",
            margin: "0 auto",
          }}
        >
          {coreSkills.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <RadialGauge skill={item.skill} level={item.level} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Contact Section
function Contact() {
  return (
    <section id="contact" style={{ background: "var(--bg-secondary)" }}>
      <div className="container">
        <div
          style={{ textAlign: "center", maxWidth: "600px", margin: "0 auto" }}
        >
          <p className="section-label">Get in Touch</p>
          <h2
            style={{ fontSize: "clamp(2rem, 4vw, 3rem)", marginBottom: "1rem" }}
          >
            Let's Connect
          </h2>
          <p
            style={{
              color: "var(--text-secondary)",
              fontSize: "1.15rem",
              marginBottom: "3rem",
              lineHeight: 1.8,
            }}
          >
            I'm currently exploring new opportunities. Whether you have a role
            in mind, want to discuss a project, or just want to say hi — I'd
            love to hear from you.
          </p>

          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: "1rem",
              marginBottom: "3rem",
              flexWrap: "wrap",
            }}
          >
            <MagneticButton
              href="mailto:ahmet@ai46.app"
              className="btn btn-primary"
            >
              <Mail size={18} />
              ahmet@ai46.app
            </MagneticButton>
            <MagneticButton
              href="https://www.linkedin.com/in/ahmet-bombaci/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline"
            >
              <Linkedin size={18} />
              LinkedIn
            </MagneticButton>
            <MagneticButton
              href="https://github.com/ahmetbombaci/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline"
            >
              <Github size={18} />
              GitHub
            </MagneticButton>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "0.5rem",
              color: "var(--text-muted)",
            }}
          >
            <MapPin size={16} />
            Chicago, IL · Open to Remote
          </div>
        </div>
      </div>
    </section>
  );
}

// Footer
function Footer() {
  return (
    <footer
      style={{
        padding: "3rem 0",
        borderTop: "1px solid var(--border-color)",
        background: "var(--bg-primary)",
      }}
    >
      <div className="container">
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "1rem",
          }}
        >
          <p
            style={{
              color: "var(--text-muted)",
              fontSize: "0.9rem",
            }}
          >
            © {new Date().getFullYear()} Ahmet Bombaci. All rights reserved.
          </p>
          <p
            style={{
              color: "var(--text-muted)",
              fontSize: "0.85rem",
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
            }}
          >
            Built with Next.js
          </p>
        </div>
      </div>
    </footer>
  );
}

// Main Page Component
export default function Home() {
  return (
    <>
      <a href="#main-content" className="skip-to-main">
        Skip to main content
      </a>
      <ScrollProgress />
      <Navigation />
      <main id="main-content">
        <Hero />
        <About />
        <Expertise />
        <Experience />
        <Skills />
        <CoreProficiency />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
