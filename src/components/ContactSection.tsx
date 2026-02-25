import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Linkedin, Github, Mail, FileText } from "lucide-react";
import ContactForm from "./ContactForm";

const contacts = [
  { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/rohan-raj1430", display: "/in/rohan-raj1430" },
  { icon: Github, label: "GitHub", href: "https://github.com/Rohan1430", display: "@Rohan1430" },
  { icon: Mail, label: "Email", href: "mailto:rohanraj9555@gmail.com", display: "rohanraj9555@gmail.com" },
];

const ContactSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="contact" className="py-24 relative">
      <div className="container mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          <div className="text-center mb-12">
            <h2 className="text-sm font-mono text-primary mb-2 tracking-wider">CONTACT</h2>
            <h3 className="text-3xl md:text-4xl font-bold mb-4">
              Let's <span className="text-gradient">Connect</span>
            </h3>
            <p className="text-muted-foreground">
              I'm open to internship and full-time opportunities in Data Analytics and Backend Development.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Contact form */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              <ContactForm />
            </motion.div>

            {/* Links */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="flex flex-col gap-4"
            >
              {contacts.map((c, i) => (
                <a
                  key={c.label}
                  href={c.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass glass-hover rounded-xl p-5 flex items-center gap-4"
                >
                  <div className="p-2.5 rounded-lg bg-primary/10">
                    <c.icon className="text-primary" size={20} />
                  </div>
                  <div>
                    <span className="text-xs font-mono text-muted-foreground">{c.label}</span>
                    <p className="text-sm text-foreground font-medium">{c.display}</p>
                  </div>
                </a>
              ))}

              <a
                href="https://drive.google.com/file/d/11uwHeBov8QqOHQAz0duKQbTPL9DAknBE/view?usp=drive_link"
                target="_blank"
                rel="noopener noreferrer"
                className="glass glass-hover rounded-xl p-5 flex items-center gap-4"
              >
                <div className="p-2.5 rounded-lg bg-primary/10">
                  <FileText className="text-primary" size={20} />
                </div>
                <div>
                  <span className="text-xs font-mono text-muted-foreground">Resume</span>
                  <p className="text-sm text-foreground font-medium">Download PDF</p>
                </div>
              </a>
            </motion.div>
          </div>
        </motion.div>
      </div>

      <div className="mt-24 border-t border-border pt-8">
        <p className="text-center text-xs text-muted-foreground font-mono">
          © 2025 Rohan Raj · Built with passion
        </p>
      </div>
    </section>
  );
};

export default ContactSection;
