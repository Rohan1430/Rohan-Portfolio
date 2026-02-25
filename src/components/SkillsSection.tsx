import { motion, useInView } from "framer-motion";
import { useRef } from "react";

interface Skill {
  name: string;
  level: number;
}

const skillGroups: { title: string; skills: Skill[] }[] = [
  {
    title: "Data Analysis",
    skills: [
      { name: "Power BI", level: 80 },
      { name: "Excel", level: 85 },
      { name: "Data Cleaning", level: 75 },
      { name: "Data Transformation", level: 70 },
    ],
  },
  {
    title: "Machine Learning",
    skills: [
      { name: "Data Preprocessing", level: 65 },
      { name: "Feature Scaling", level: 60 },
      { name: "Model Evaluation", level: 55 },
    ],
  },
  {
    title: "Backend",
    skills: [
      { name: "Java", level: 80 },
      { name: "Spring Boot", level: 70 },
      { name: "REST APIs", level: 75 },
    ],
  },
  {
    title: "Database",
    skills: [
      { name: "MySQL", level: 80 },
      { name: "SQL", level: 85 },
      { name: "Normalization", level: 70 },
    ],
  },
  {
    title: "Tools",
    skills: [
      { name: "GitHub", level: 80 },
      { name: "Postman", level: 75 },
      { name: "IntelliJ IDEA", level: 70 },
    ],
  },
];

const SkillBar = ({ skill, inView, delay }: { skill: Skill; inView: boolean; delay: number }) => (
  <div className="mb-3 last:mb-0">
    <div className="flex justify-between text-sm mb-1.5">
      <span className="text-foreground font-medium">{skill.name}</span>
      <span className="text-muted-foreground font-mono text-xs">{skill.level}%</span>
    </div>
    <div className="h-2 rounded-full bg-secondary overflow-hidden">
      <motion.div
        className="h-full rounded-full bg-gradient-to-r from-primary to-primary/60"
        initial={{ width: 0 }}
        animate={inView ? { width: `${skill.level}%` } : { width: 0 }}
        transition={{ duration: 1, delay, ease: "easeOut" }}
      />
    </div>
  </div>
);

const SkillsSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="skills" className="py-24 relative">
      <div className="container mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-sm font-mono text-primary mb-2 tracking-wider">SKILLS</h2>
          <h3 className="text-3xl md:text-4xl font-bold mb-12">
            My <span className="text-gradient">Toolkit</span>
          </h3>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl">
          {skillGroups.map((group, i) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 * i, duration: 0.5 }}
              className="glass glass-hover rounded-xl p-6"
            >
              <h4 className="font-semibold text-primary mb-5 text-sm font-mono tracking-wide">
                {group.title}
              </h4>
              {group.skills.map((skill, j) => (
                <SkillBar
                  key={skill.name}
                  skill={skill}
                  inView={inView}
                  delay={0.1 * i + 0.08 * j}
                />
              ))}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
