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
} from "lucide-react";
import ScrollProgress from "./components/ScrollProgress";
import AnimatedNumber from "./components/AnimatedNumber";

// Navigation Component
function Navigation() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = ["About", "Expertise", "Experience", "Skills", "Contact"];

  return (
    <nav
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
        <a
          href="#"
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "1.5rem",
            fontWeight: 700,
            color: "var(--text-primary)",
            textDecoration: "none",
          }}
        >
          Ahmet Bombaci
        </a>

        <div style={{ display: "flex", gap: "2rem", alignItems: "center" }}>
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              style={{
                color: "var(--text-secondary)",
                textDecoration: "none",
                fontSize: "0.9rem",
                fontWeight: 500,
                transition: "color 0.2s ease",
              }}
              onMouseEnter={(e) =>
                (e.target.style.color = "var(--accent-primary)")
              }
              onMouseLeave={(e) =>
                (e.target.style.color = "var(--text-secondary)")
              }
            >
              {item}
            </a>
          ))}
        </div>
      </div>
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
              Staff Software Engineer & GenAI Consultant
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
              Building scalable systems at the intersection of healthcare,
              compliance, and AI.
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
            Engineering Excellence Since 2006
          </h2>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "2fr 1fr",
            gap: "4rem",
            alignItems: "start",
          }}
        >
          <div>
            <p
              style={{
                fontSize: "1.15rem",
                color: "var(--text-secondary)",
                marginBottom: "1.5rem",
                lineHeight: 1.8,
              }}
            >
              I'm a Staff Software Engineer with over 15 years of experience
              building scalable backend systems and APIs across healthcare,
              travel, and financial technology. From processing 1M+ daily
              healthcare transactions at{" "}
              <strong style={{ color: "var(--text-primary)" }}>
                Collective Health
              </strong>{" "}
              to building 10,000+ TPS reservation systems at{" "}
              <strong style={{ color: "var(--text-primary)" }}>Amadeus</strong>,
              I've consistently delivered high-impact solutions at scale.
            </p>

            <p
              style={{
                fontSize: "1.15rem",
                color: "var(--text-secondary)",
                marginBottom: "1.5rem",
                lineHeight: 1.8,
              }}
            >
              Currently, I run{" "}
              <strong style={{ color: "var(--accent-primary)" }}>AI46</strong>,
              a GenAI consultancy where I build RAG pipelines, evaluate LLM
              providers, and design human-in-the-loop workflows for
              compliance-critical applications. I'm passionate about the
              intersection of AI and regulated industries — where accuracy isn't
              optional.
            </p>

            <p
              style={{
                fontSize: "1.15rem",
                color: "var(--text-secondary)",
                lineHeight: 1.8,
              }}
            >
              What energizes me: complex data problems, clean API design,
              mentoring engineers, and building systems that actually matter.
            </p>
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
  const experiences = [
    {
      company: "AI46",
      role: "Founder & GenAI Consultant",
      period: "2025 – Present",
      location: "Chicago, IL",
      description:
        "Building RAG pipelines for document processing and compliance automation. Evaluating LLM providers for enterprise use cases.",
      highlights: [
        "Built production RAG pipelines reducing document review time by 70%",
        "Implemented human-in-the-loop validation for compliance-critical decisions",
        "Created evaluation frameworks for hallucination detection and mitigation",
      ],
    },
    {
      company: "Collective Health",
      role: "Staff Software Engineer",
      period: "2018 – 2025",
      location: "Chicago, IL",
      duration: "6.5 years",
      description:
        "Built healthcare data platforms processing 1M+ eligibility and claims records daily with 99.9% accuracy.",
      highlights: [
        "Led RabbitMQ-to-Kafka migration with zero downtime",
        "Designed HIPAA-compliant systems with comprehensive audit trails",
        "Integrated with 10+ external healthcare vendors",
        "Built production AI/ML solution using Vertex AI for intelligent search",
      ],
    },
    {
      company: "United Airlines",
      role: "Senior Developer / Team Lead",
      period: "2017 – 2018",
      location: "Chicago, IL",
      description:
        "Led team building enterprise applications and high-throughput notification systems.",
      highlights: [
        "Designed platform processing 300K+ operational messages daily",
        "Built RESTful APIs integrating multiple enterprise systems",
        "Implemented MongoDB schemas optimized for high-read workloads",
      ],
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
        "Built systems handling 10,000+ TPS for mission-critical operations",
        "Integrated payment gateway APIs with PCI compliance",
        "Delivered Star Alliance integration across international teams",
        "Designed distributed systems spanning multiple data centers",
      ],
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
            <div
              key={i}
              style={{
                marginBottom: "2.5rem",
              }}
            >
              <div className="card" style={{ padding: "2rem" }}>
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
                  <div style={{ textAlign: "right" }}>
                    <div
                      style={{
                        fontSize: "0.9rem",
                        color: "var(--text-secondary)",
                        fontWeight: 500,
                      }}
                    >
                      {exp.period}
                    </div>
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
                    <li
                      key={j}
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
                    </li>
                  ))}
                </ul>
              </div>
            </div>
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
      skills: ["Java", "Python", "TypeScript", "JavaScript", "Kotlin", "SQL"],
    },
    {
      title: "Frameworks",
      icon: <Layers size={20} />,
      skills: [
        "Spring Boot",
        "Node.js",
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
        "AWS",
        "Kubernetes",
        "Docker",
        "Terraform",
        "CI/CD",
        "Prometheus",
      ],
    },
    {
      title: "AI/ML",
      icon: <Brain size={20} />,
      skills: [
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
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "1.5rem",
          }}
        >
          {skillCategories.map((category, i) => (
            <div key={i} className="card" style={{ padding: "1.5rem" }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.75rem",
                  marginBottom: "1rem",
                  color: "var(--accent-primary)",
                }}
              >
                {category.icon}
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
                  <span
                    key={j}
                    className="tech-badge"
                    style={{ fontSize: "0.8rem", padding: "0.4rem 0.8rem" }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Education row */}
        <div style={{ marginTop: "3rem" }}>
          <div
            className="card"
            style={{
              padding: "2rem",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: "2rem",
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
          </div>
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
            <motion.a
              href="mailto:ahmet@ai46.app"
              className="btn btn-primary"
              whileHover={{ scale: 1.05, boxShadow: "var(--shadow-md)" }}
              whileTap={{ scale: 0.95 }}
              animate={{
                boxShadow: [
                  "0 2px 8px rgba(30, 64, 175, 0.15)",
                  "0 2px 12px rgba(30, 64, 175, 0.25)",
                  "0 2px 8px rgba(30, 64, 175, 0.15)",
                ],
              }}
              transition={{
                boxShadow: { duration: 2, repeat: Infinity },
              }}
            >
              <Mail size={18} />
              ahmet@ai46.app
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
    <main>
      <ScrollProgress />
      <Navigation />
      <Hero />
      <About />
      <Expertise />
      <Experience />
      <Skills />
      <Contact />
      <Footer />
    </main>
  );
}
