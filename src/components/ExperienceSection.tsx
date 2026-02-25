import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Briefcase, GraduationCap } from "lucide-react";

const timeline = [
  {
    type: "work" as const,
    icon: Briefcase,
    title: "Software Engineer Intern",
    org: "Amagle Software",
    period: "Present",
    points: [
      "Developed and maintained backend REST APIs using Java and Spring Boot for production applications",
      "Managed relational databases with MySQL, writing optimized queries and ensuring data integrity",
      "Gained hands-on experience with production workflows, version control, and collaborative development",
    ],
  },
  {
    type: "education" as const,
    icon: GraduationCap,
    title: "Master of Computer Applications (MCA)",
    org: "RNS Institute of Technology",
    period: "Ongoing",
    points: [
      "Focused on data analytics, machine learning fundamentals, and backend development",
      "Building real-world projects involving data processing and API development",
    ],
  },
];

const ExperienceSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" className="py-24 relative">
      <div className="container mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-sm font-mono text-primary mb-2 tracking-wider">EXPERIENCE</h2>
          <h3 className="text-3xl md:text-4xl font-bold mb-12">
            Professional <span className="text-gradient">Journey</span>
          </h3>
        </motion.div>

        <div className="max-w-3xl relative">
          {/* Vertical line */}
          <div className="absolute left-[11px] top-0 bottom-0 w-0.5 bg-border" />

          <div className="space-y-10">
            {timeline.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.25 * i, duration: 0.6 }}
                className="relative pl-10"
              >
                {/* Icon dot */}
                <div className="absolute left-0 top-0 w-6 h-6 rounded-full bg-primary flex items-center justify-center z-10">
                  <item.icon size={12} className="text-primary-foreground" />
                </div>

                <div className="glass glass-hover rounded-2xl p-7">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
                    <div>
                      <h4 className="text-lg font-bold text-foreground">{item.title}</h4>
                      <p className="text-primary font-medium text-sm">{item.org}</p>
                    </div>
                    <span className="text-xs font-mono text-muted-foreground mt-2 sm:mt-0 bg-secondary px-3 py-1 rounded-full">
                      {item.period}
                    </span>
                  </div>

                  <ul className="space-y-2.5 text-sm text-muted-foreground">
                    {item.points.map((point, j) => (
                      <li key={j} className="flex items-start gap-3">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
