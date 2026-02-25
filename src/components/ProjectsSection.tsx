import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState } from "react";
import { ExternalLink, BarChart3, Server, Brain, X } from "lucide-react";

type Category = "All" | "Backend" | "Data Analytics" | "Machine Learning";

interface Project {
  icon: typeof BarChart3;
  title: string;
  category: Category;
  shortDesc: string;
  fullDesc: string;
  problem: string;
  tools: string[];
  github: string;
}

const projects: Project[] = [
  {
    icon: BarChart3,
    title: "Sales Data Dashboard",
    category: "Data Analytics",
    shortDesc: "Interactive Power BI dashboard analyzing sales trends and regional performance.",
    fullDesc:
      "Built a comprehensive Power BI dashboard that transforms raw sales data into actionable business intelligence. The dashboard includes revenue breakdowns by region, product category analysis, time-series trend visualizations, and KPI cards for quick executive summaries. Data was cleaned and transformed from multiple Excel sources using Power Query.",
    problem: "Raw sales data lacked structure and actionable insights for stakeholders.",
    tools: ["Power BI", "Excel", "Data Cleaning", "DAX", "Power Query"],
    github: "https://github.com/Rohan1430",
  },
  {
    icon: Server,
    title: "Student Management REST API",
    category: "Backend",
    shortDesc: "Full CRUD REST API for managing student records with Spring Boot.",
    fullDesc:
      "Designed and developed a RESTful API using Spring Boot and MySQL for complete student lifecycle management. Implemented proper request validation, exception handling with custom error responses, pagination support, and database normalization. The API follows REST conventions with proper HTTP status codes and is documented for easy frontend integration.",
    problem: "Manual student data management was error-prone and unscalable.",
    tools: ["Spring Boot", "Java", "MySQL", "REST API", "JPA/Hibernate"],
    github: "https://github.com/Rohan1430",
  },
  {
    icon: Brain,
    title: "Rain IQ",
    category: "Machine Learning",
    shortDesc: "ML-based rainfall prediction system using weather data and classification models.",
    fullDesc:
      "Developed a machine learning project that predicts whether it will rain tomorrow based on historical weather data. Applied data preprocessing, feature scaling, and evaluated multiple classification models including Logistic Regression, Decision Trees, and Random Forest to identify the best-performing approach. The project demonstrates end-to-end ML pipeline from data cleaning to model evaluation.",
    problem: "Accurate rainfall prediction is critical for agriculture and daily planning but traditional methods lack precision.",
    tools: ["Python", "Scikit-learn", "Pandas", "NumPy", "Matplotlib"],
    github: "https://github.com/Rohan1430/Rain_IQ",
  },
];

const categories: Category[] = ["All", "Data Analytics", "Backend", "Machine Learning"];

const ProjectModal = ({ project, onClose }: { project: Project; onClose: () => void }) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="fixed inset-0 z-50 flex items-center justify-center p-4"
    onClick={onClose}
  >
    <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" />
    <motion.div
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 0.9, opacity: 0 }}
      transition={{ type: "spring", damping: 25 }}
      className="glass glow-border rounded-2xl p-8 max-w-lg w-full relative z-10 max-h-[85vh] overflow-y-auto"
      onClick={(e) => e.stopPropagation()}
    >
      <button
        onClick={onClose}
        className="absolute top-4 right-4 p-2 rounded-lg hover:bg-secondary text-muted-foreground hover:text-foreground transition-colors"
      >
        <X size={18} />
      </button>

      <div className="p-3 rounded-xl bg-primary/10 inline-block mb-4">
        <project.icon className="text-primary" size={28} />
      </div>

      <h3 className="text-2xl font-bold text-foreground mb-2">{project.title}</h3>
      <span className="text-xs font-mono text-primary bg-primary/10 px-2 py-1 rounded-full">
        {project.category}
      </span>

      <p className="text-muted-foreground mt-4 leading-relaxed text-sm">{project.fullDesc}</p>

      <div className="mt-6">
        <span className="text-xs font-mono text-primary">Problem Solved →</span>
        <p className="text-sm text-muted-foreground mt-1">{project.problem}</p>
      </div>

      <div className="mt-6">
        <span className="text-xs font-mono text-primary mb-2 block">Tech Stack</span>
        <div className="flex flex-wrap gap-2">
          {project.tools.map((tool) => (
            <span
              key={tool}
              className="text-xs px-2.5 py-1 rounded-md bg-secondary text-secondary-foreground font-mono"
            >
              {tool}
            </span>
          ))}
        </div>
      </div>

      <a
        href={project.github}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-6 inline-flex items-center gap-2 bg-primary text-primary-foreground px-5 py-2.5 rounded-lg font-semibold text-sm glow-btn transition-all duration-300"
      >
        View on GitHub
        <ExternalLink size={14} />
      </a>
    </motion.div>
  </motion.div>
);

const ProjectsSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [activeFilter, setActiveFilter] = useState<Category>("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filtered = activeFilter === "All" ? projects : projects.filter((p) => p.category === activeFilter);

  return (
    <section id="projects" className="py-24 relative">
      <div className="container mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-sm font-mono text-primary mb-2 tracking-wider">PROJECTS</h2>
          <h3 className="text-3xl md:text-4xl font-bold mb-8">
            Featured <span className="text-gradient">Work</span>
          </h3>

          {/* Filters */}
          <div className="flex flex-wrap gap-2 mb-10">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`text-xs font-mono px-4 py-2 rounded-full transition-all duration-300 ${
                  activeFilter === cat
                    ? "bg-primary text-primary-foreground glow-btn"
                    : "glass glass-hover text-muted-foreground hover:text-foreground"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="grid md:grid-cols-2 gap-8 max-w-5xl"
          >
            {filtered.map((project, i) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.15 * i, duration: 0.6 }}
                onClick={() => setSelectedProject(project)}
                className="glass glass-hover rounded-2xl p-8 cursor-pointer group"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="p-3 rounded-xl bg-primary/10 group-hover:bg-primary/20 transition-colors">
                    <project.icon className="text-primary" size={24} />
                  </div>
                  <span className="text-xs font-mono text-muted-foreground bg-secondary px-2 py-1 rounded-full">
                    {project.category}
                  </span>
                </div>

                <h4 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {project.title}
                </h4>
                <p className="text-sm text-muted-foreground mb-5 leading-relaxed">
                  {project.shortDesc}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tools.slice(0, 4).map((tool) => (
                    <span
                      key={tool}
                      className="text-xs px-2.5 py-1 rounded-md bg-secondary text-secondary-foreground font-mono"
                    >
                      {tool}
                    </span>
                  ))}
                </div>

                <span className="text-xs text-primary font-medium">Click for details →</span>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {filtered.length === 0 && (
          <p className="text-muted-foreground text-center py-12 font-mono text-sm">
            No projects in this category yet. Stay tuned!
          </p>
        )}
      </div>

      <AnimatePresence>
        {selectedProject && (
          <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
        )}
      </AnimatePresence>
    </section>
  );
};

export default ProjectsSection;
