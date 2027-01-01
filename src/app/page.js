
"use client";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Code2,
  Sparkles,
} from "lucide-react";
import Navbar from "@/components/Navbar";

export default function Home() {
  return (
    <main>
      <Navbar />

      {/* HERO SECTION */}
      <section className="hero section-padding" id="home">
        <div className="hero-top">
          <span className="eyebrow">
            <span className="status-dot"></span>
            COMPUTER SCIENCE & AI STUDENT
          </span>

          <span className="hero-index">PORTFOLIO — 2026</span>
        </div>

        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 45 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
        >
          <p className="intro-text">Hello, I'm</p>

          <h1>
            YASH
            <br />
            <span>PATEL<span className="accent">.</span></span>
          </h1>

          <div className="hero-bottom">
            <p className="hero-description">
              I build digital experiences through
              <span> code, creativity and technology.</span>
              Currently exploring software development
              and artificial intelligence.
            </p>

            <a href="#work" className="round-link">
              <ArrowDown size={22} />
            </a>
          </div>
        </motion.div>

        <div className="hero-footer">
          <span>BASED IN INDIA</span>
          <span>DEVELOPING MY NEXT IDEA ↗</span>
          <span>SCROLL TO EXPLORE ↓</span>
        </div>

        <div className="hero-decoration">YP</div>
      </section>

      {/* ABOUT SECTION */}
      <section className="about section-padding" id="about">
        <div className="section-label">
          <span>01 / ABOUT ME</span>
          <span>GET TO KNOW ME</span>
        </div>

        <div className="about-content">
          <h2>
            Turning ideas into
            <span> meaningful digital experiences.</span>
          </h2>

          <div className="about-details">
            <p>
              I'm Yash Patel, a final-semester B.Tech
              Computer Science and Artificial Intelligence
              student. I enjoy building applications,
              exploring new technologies and solving
              real-world problems through code.
            </p>

            <p>
              My interests include full-stack development,
              artificial intelligence and creating
              user-friendly digital products.
            </p>
          </div>
        </div>
      </section>

      {/* WORK SECTION */}
      <section className="work section-padding" id="work">
        <div className="section-label">
          <span>02 / SELECTED WORK</span>
          <span>THINGS I'VE BUILT</span>
        </div>

        <h2 className="section-heading">
          Selected <span>projects.</span>
        </h2>

        <div className="project-grid">
          <Project
            number="01"
            name="AI Career Guidance Agent"
            category="ARTIFICIAL INTELLIGENCE"
            description="An AI-powered application designed to help users explore career opportunities and receive career guidance."
            tech="Python · AI · Web"
          />

          
<div className="project-card">
  <div className="project-icon">👗</div>
  <span className="section-label">AI / AR PROJECT</span>
  <h3>Insta-Try</h3>
  <p>
    An AI-powered virtual fashion try-on experience
    combining Generative AI and Augmented Reality
    to help users visualize fashion items.
  </p>
  <div className="project-links">
    <a
      href="https://instatry-app.web.app/"
      target="_blank"
      rel="noreferrer"
    >
      Live Demo ↗
    </a>
  </div>
</div>

<div className="project-card">
  <div className="project-icon">🤖</div>
  <span className="section-label">AI WEB APPLICATION</span>
  <h3>AI Municipal Chatbot</h3>
  <p>
    An AI-based municipal chatbot project designed
    to help users access municipal information and
    assistance.
  </p>
  <div className="project-links">
    <a
      href="https://github.com/yash232323/ai-municipal-chatbot"
      target="_blank"
      rel="noreferrer"
    >
      GitHub ↗
    </a>
  </div>
</div>

          
<Project
  number="04"
  name="Voyage AI — AI Travel Planner"
  category="GENERATIVE AI · FULL-STACK"
  description="A Gemini-powered travel planner that generates personalized day-by-day itineraries, interactive destination maps, restaurant recommendations and saved trips."
  tech="Next.js · TypeScript · Gemini API · Leaflet · OpenStreetMap · Three.js"
  liveUrl="https://voyage-ai-travel-planner-theta.vercel.app"
  githubUrl="https://github.com/yash232323/voyage-ai-travel-planner"
/>

        </div>
      </section>

      {/* SKILLS SECTION */}
      <section className="skills section-padding" id="skills">
        <div className="section-label">
          <span>03 / MY TOOLKIT</span>
          <span>TECHNOLOGIES I USE</span>
        </div>

        <h2 className="section-heading">
          Skills & <span>technologies.</span>
        </h2>

        <div className="skill-list">
          {[
            "Java",
            "Python",
            "JavaScript",
            "React.js",
            "Next.js",
            "HTML & CSS",
            "SQL / MySQL",
            "Git & GitHub",
          ].map((skill, index) => (
            <div className="skill-item" key={skill}>
              <span>0{index + 1}</span>
              <h3>{skill}</h3>
              <ArrowUpRight size={20} />
            </div>
          ))}
        </div>
      </section>

      {/* JOURNEY SECTION */}
      <section className="journey section-padding" id="journey">
        <div className="section-label">
          <span>04 / MY JOURNEY</span>
          <span>THE STORY SO FAR</span>
        </div>

        <h2 className="section-heading">
          Learning. Building. <span>Growing.</span>
        </h2>

        <div className="timeline">
          <div className="timeline-item">
            <span>2023 — 2026</span>
            <div>
              <h3>B.Tech Computer Science & AI</h3>
              <p>Parul University</p>
              <p>Building a foundation in computer science,
                programming and artificial intelligence.</p>
            </div>
          </div>

          <div className="timeline-item">
            <span>2025 — 2026</span>
            <div>
              <h3>Projects & Development</h3>
              <p>Personal and academic projects</p>
              <p>Practicing programming and building
                practical software applications.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section className="contact section-padding" id="contact">
        <div className="section-label">
          <span>05 / GET IN TOUCH</span>
          <span>LET'S CONNECT</span>
        </div>

        <p className="eyebrow">HAVE AN IDEA OR OPPORTUNITY?</p>

        <h2>
          Let's make
          <br />
          something <span>great.</span>
        </h2>

        <a
          className="email-link"
          href="mailto:yashhpatel0506@gmail.com"
        >
          yashhpatel0506@gmail.com
          <ArrowUpRight />
        </a>

        <div className="social-links">
          <a href="https://github.com/yash232323"
             target="_blank" rel="noreferrer">
            <span>GH</span> GitHub
          </a>

          <a
            href="https://linkedin.com/in/yash-patel-3512192a1"
            target="_blank"
            rel="noreferrer"
          >
           <span>in</span> LinkedIn
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <a href="#home" className="brand">
          YP<span>.</span>
        </a>

        <p>Designed & developed by Yash Patel © 2026</p>

        <a href="#home">
          BACK TO TOP ↑
        </a>
      </footer>

{/* SKILLS SECTION */}
<section id="skills" className="section">
  <div className="section-heading">
    <span className="section-label">WHAT I WORK WITH</span>
    <h2>My <span>Skills</span></h2>
    <p>Technologies and tools I use to build and develop projects.</p>
  </div>

  <div className="skills-grid">
    {[
      "Java",
      "Python",
      "C",
      "JavaScript",
      "HTML",
      "CSS",
      "React",
      "Next.js",
      "SQL",
      "MySQL",
      "Git",
      "GitHub",
    ].map((skill) => (
      <div className="skill-card" key={skill}>
        <span>{skill}</span>
      </div>
    ))}
  </div>
</section>

{/* JOURNEY SECTION */}
<section id="journey" className="section">
  <div className="section-heading">
    <span className="section-label">MY BACKGROUND</span>
    <h2>My <span>Journey</span></h2>
  </div>

  <div className="journey-card">
    <span className="section-label">EDUCATION</span>
    <h3>B.Tech – Computer Science & AI</h3>
    <h4>Parul University</h4>
    <p>
      Currently in my final semester, building my technical
      knowledge through programming, development and practical projects.
    </p>
  </div>
</section>

{/* CONTACT SECTION */}
<section id="contact" className="section">
  <div className="section-heading">
    <span className="section-label">LET'S CONNECT</span>
    <h2>Have a project in <span>mind?</span></h2>
    <p>
      I'm open to opportunities, collaborations and learning experiences.
      Let's connect!
    </p>
  </div>

  <div className="contact-links">
    <a href="mailto:yashhpatel0506@gmail.com">
      Email Me ↗
    </a>

    <a href="https://github.com/yash232323" target="_blank" rel="noreferrer">
      GitHub ↗
    </a>

    <a href="https://linkedin.com/in/yash-patel-3512192a1" target="_blank" rel="noreferrer">
      LinkedIn ↗
    </a>
  </div>
</section>
<footer className="footer">
  <p>© 2026 Yash Patel. All rights reserved.</p>
  <p>Designed & built with passion.</p>
</footer>
    </main>
  );
}


function Project({
  number,
  name,
  category,
  description,
  tech,
  liveUrl,
  githubUrl,
}) {
  return (
    <motion.article
      className="project-card"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <div className="project-visual">
        <span>{number} / 04</span>
        <Code2 size={48} strokeWidth={1} />
        <Sparkles className="project-sparkle" size={24} />
      </div>

      <div className="project-info">
        <span>{category}</span>
        <h3>{name}</h3>
        <p>{description}</p>

        <div className="project-tech">{tech}</div>

        <div className="project-links">
          {liveUrl && (
            <a href={liveUrl} target="_blank" rel="noreferrer">
              Live Demo ↗
            </a>
          )}

          {githubUrl && (
            <a href={githubUrl} target="_blank" rel="noreferrer">
              GitHub ↗
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}
