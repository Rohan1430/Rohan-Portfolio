import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Download, Briefcase, GraduationCap, Code2, Database, BarChart3 } from "lucide-react";

const resumeHighlights = [
  { icon: Briefcase, title: "Software Engineer Intern", subtitle: "Amagle Software · Present" },
  { icon: GraduationCap, title: "MCA", subtitle: "RNS Institute of Technology · Ongoing" },
  { icon: Code2, title: "Backend Development", subtitle: "Java, Spring Boot, REST APIs" },
  { icon: Database, title: "Database Management", subtitle: "MySQL, SQL, Normalization" },
  { icon: BarChart3, title: "Data Analytics", subtitle: "Power BI, Excel, Data Cleaning" },
];

const ResumeSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="resume" className="py-24 relative">
      <div className="container mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-sm font-mono text-primary mb-2 tracking-wider">RESUME</h2>
          <h3 className="text-3xl md:text-4xl font-bold mb-12">
            Professional <span className="text-gradient">Summary</span>
          </h3>
        </motion.div>

        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="glass glow-border rounded-2xl p-8"
          >
            <div className="flex items-center justify-between mb-8">
              <div>
                <h4 className="text-2xl font-bold text-foreground">Rohan Raj</h4>
                <p className="text-primary font-mono text-sm">Software Engineer Intern</p>
              </div>
              <a
                href="https://drive.google.com/file/d/11uwHeBov8QqOHQAz0duKQbTPL9DAknBE/view?usp=drive_link"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-5 py-2.5 rounded-lg font-semibold text-sm glow-btn transition-all duration-300"
              >
                <Download size={16} />
                Download CV
              </a>
            </div>

            <div className="space-y-4">
              {resumeHighlights.map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: -15 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.3 + 0.1 * i, duration: 0.4 }}
                  className="flex items-center gap-4 p-3 rounded-lg hover:bg-secondary/50 transition-colors"
                >
                  <div className="p-2 rounded-lg bg-primary/10 flex-shrink-0">
                    <item.icon className="text-primary" size={18} />
                  </div>
                  <div>
                    <p className="text-foreground font-medium text-sm">{item.title}</p>
                    <p className="text-xs text-muted-foreground font-mono">{item.subtitle}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ResumeSection;
