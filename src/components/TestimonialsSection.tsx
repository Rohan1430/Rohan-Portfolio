import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Quote } from "lucide-react";

const testimonials = [
  {
    name: "Coming Soon",
    role: "Colleague / Mentor",
    text: "This section will feature recommendations and testimonials from mentors, colleagues, and collaborators.",
  },
  {
    name: "Your Review Here",
    role: "Recruiter / Manager",
    text: "If you've worked with me, I'd love to feature your testimonial here. Feel free to reach out!",
  },
];

const TestimonialsSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="py-24 relative">
      <div className="container mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-sm font-mono text-primary mb-2 tracking-wider">TESTIMONIALS</h2>
          <h3 className="text-3xl md:text-4xl font-bold mb-12">
            What People <span className="text-gradient">Say</span>
          </h3>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 max-w-4xl">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.15 * i, duration: 0.5 }}
              className="glass glass-hover rounded-xl p-8 relative"
            >
              <Quote className="text-primary/20 absolute top-4 right-4" size={32} />
              <p className="text-muted-foreground text-sm leading-relaxed mb-6 italic">
                "{t.text}"
              </p>
              <div>
                <p className="text-foreground font-semibold text-sm">{t.name}</p>
                <p className="text-xs text-muted-foreground font-mono">{t.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
