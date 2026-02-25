import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Database, BarChart3, Code2 } from "lucide-react";
import profileImg from "@/assets/profile.jpeg";

const highlights = [
  { icon: BarChart3, label: "Data Analytics", desc: "Dashboards & insights from raw data" },
  { icon: Database, label: "Databases", desc: "Structured schemas, SQL optimization" },
  { icon: Code2, label: "Backend Dev", desc: "APIs, services & production workflows" },
];

const AboutSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          <h2 className="text-sm font-mono text-primary mb-2 tracking-wider">ABOUT ME</h2>
          <h3 className="text-3xl md:text-4xl font-bold mb-8">
            Building with <span className="text-gradient">Data & Code</span>
          </h3>

          <div className="flex flex-col md:flex-row items-center gap-8 mb-12">
            <div className="flex-shrink-0 group">
              <div className="relative">
                <div className="absolute -inset-1 rounded-full bg-primary/15 blur-md group-hover:bg-primary/25 transition-all duration-500" />
                <img
                  src={profileImg}
                  alt="Rohan Raj – Software Engineer Intern"
                  className="relative w-32 h-32 rounded-full object-cover border-2 border-primary/30 shadow-lg group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
              </div>
            </div>
            <p className="text-muted-foreground text-lg leading-relaxed max-w-2xl text-center md:text-left">
              I'm an MCA student at RNS Institute of Technology, passionate about turning messy data into
              meaningful insights. I enjoy building dashboards, writing clean backend services, and designing
              structured databases. Currently interning at Amagle Software, where I contribute to production APIs
              and deepen my understanding of real-world engineering.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {highlights.map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.2 + i * 0.15, duration: 0.5 }}
                className="glass glass-hover rounded-xl p-6"
              >
                <item.icon className="text-primary mb-3" size={28} />
                <h4 className="font-semibold text-foreground mb-1">{item.label}</h4>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
