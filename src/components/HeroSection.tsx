import { motion } from "framer-motion";
import { ArrowDown, FileText, Mail } from "lucide-react";
import { useState, useEffect } from "react";
import profileImg from "@/assets/profile.jpeg";

const roles = [
  "Aspiring Data Analyst",
  "Backend Developer",
  "Data & ML Enthusiast",
];

const useTypingEffect = (strings: string[], typingSpeed = 80, deletingSpeed = 50, pauseTime = 1800) => {
  const [text, setText] = useState("");
  const [stringIndex, setStringIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = strings[stringIndex];
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setText(current.slice(0, text.length + 1));
        if (text.length === current.length) {
          setTimeout(() => setIsDeleting(true), pauseTime);
        }
      } else {
        setText(current.slice(0, text.length - 1));
        if (text.length === 0) {
          setIsDeleting(false);
          setStringIndex((prev) => (prev + 1) % strings.length);
        }
      }
    }, isDeleting ? deletingSpeed : typingSpeed);
    return () => clearTimeout(timeout);
  }, [text, isDeleting, stringIndex, strings, typingSpeed, deletingSpeed, pauseTime]);

  return text;
};

const HeroSection = () => {
  const typedText = useTypingEffect(roles);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-40" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-primary/5 blur-[120px] animate-pulse-glow" />
      <div className="absolute bottom-1/4 right-1/4 w-72 h-72 rounded-full bg-primary/10 blur-[100px] animate-pulse-glow" style={{ animationDelay: "1.5s" }} />

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12 max-w-6xl mx-auto">

          {/* Profile Image — shows first on mobile */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8, ease: "easeOut" }}
            className="flex-shrink-0 order-first md:order-first"
          >
            <div className="relative group">
              {/* Outer decorative ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                className="absolute -inset-3 rounded-full opacity-60"
                style={{
                  background: "conic-gradient(from 0deg, hsl(var(--primary) / 0.4), transparent 40%, hsl(var(--primary) / 0.2) 60%, transparent 80%, hsl(var(--primary) / 0.4))",
                }}
              />
              {/* Soft glow behind photo */}
              <div className="absolute -inset-4 rounded-full bg-primary/15 blur-2xl group-hover:bg-primary/25 transition-all duration-700" />
              {/* Gradient accent ring */}
              <div
                className="absolute -inset-1 rounded-full"
                style={{
                  background: "linear-gradient(135deg, hsl(var(--primary)), hsl(187 60% 75%), hsl(var(--primary) / 0.3))",
                  padding: "2px",
                }}
              >
                <div className="w-full h-full rounded-full bg-background" />
              </div>
              {/* Floating animation wrapper */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              >
                <img
                  src={profileImg}
                  alt="Rohan Raj – Software Engineer Intern"
                  className="relative w-56 h-56 md:w-72 md:h-72 rounded-full object-cover border-2 border-primary/20 shadow-2xl group-hover:scale-[1.04] transition-transform duration-500"
                  loading="eager"
                />
              </motion.div>
            </div>
          </motion.div>

          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex-1 text-center md:text-left"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="inline-block glass px-4 py-1.5 rounded-full mb-8"
            >
              <span className="text-xs font-mono text-primary tracking-wider">
                OPEN TO OPPORTUNITIES
              </span>
            </motion.div>

            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-4">
              <span className="text-foreground">Rohan</span>{" "}
              <span className="text-gradient">Raj</span>
            </h1>

            <div className="h-8 md:h-10 mb-2 flex items-center justify-center md:justify-start">
              <span className="text-lg md:text-xl text-primary font-mono">
                {typedText}
                <span className="animate-pulse">|</span>
              </span>
            </div>

            <p className="text-sm md:text-base text-muted-foreground mb-2">
              Software Engineer Intern at Amagle Software
            </p>
            <p className="text-sm md:text-base text-muted-foreground mb-10">
              MCA Student @ RNSIT · Building with Data & Code
            </p>

            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-lg font-semibold text-sm glow-btn transition-all duration-300"
              >
                View Projects
                <ArrowDown size={16} />
              </a>
              <a
                href="https://drive.google.com/file/d/11uwHeBov8QqOHQAz0duKQbTPL9DAknBE/view?usp=drive_link"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 glass glass-hover px-6 py-3 rounded-lg font-semibold text-sm text-foreground"
              >
                <FileText size={16} />
                Resume
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 glass glass-hover px-6 py-3 rounded-lg font-semibold text-sm text-foreground"
              >
                <Mail size={16} />
                Contact
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <div className="w-5 h-9 rounded-full border-2 border-muted-foreground/30 flex justify-center pt-2">
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-1 h-1 rounded-full bg-primary"
          />
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
