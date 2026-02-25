import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { Code2, FolderOpen, Award, Coffee } from "lucide-react";

const stats = [
  { icon: Code2, value: 15, suffix: "+", label: "Skills Mastered" },
  { icon: FolderOpen, value: 5, suffix: "+", label: "Projects Built" },
  { icon: Award, value: 1, suffix: "", label: "Internship" },
  { icon: Coffee, value: 500, suffix: "+", label: "Cups of Coffee" },
];

const Counter = ({ target, suffix, inView }: { target: number; suffix: string; inView: boolean }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 1500;
    const step = Math.ceil(target / (duration / 16));
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 16);
    return () => clearInterval(timer);
  }, [inView, target]);

  return (
    <span className="text-3xl md:text-4xl font-extrabold text-primary font-mono">
      {count}{suffix}
    </span>
  );
};

const StatsSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="py-16 relative">
      <div className="container mx-auto px-6" ref={ref}>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 * i, duration: 0.5 }}
              className="glass glass-hover rounded-xl p-6 text-center"
            >
              <stat.icon className="text-primary mx-auto mb-3" size={24} />
              <Counter target={stat.value} suffix={stat.suffix} inView={inView} />
              <p className="text-xs text-muted-foreground mt-2 font-mono">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
