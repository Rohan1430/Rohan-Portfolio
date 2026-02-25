import { useState } from "react";
import { motion } from "framer-motion";
import { Send, CheckCircle } from "lucide-react";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100, "Name too long"),
  email: z.string().trim().email("Invalid email address").max(255, "Email too long"),
  message: z.string().trim().min(1, "Message is required").max(1000, "Message must be under 1000 characters"),
});

type FormData = z.infer<typeof contactSchema>;
type FormErrors = Partial<Record<keyof FormData, string>>;

const ContactForm = () => {
  const [form, setForm] = useState<FormData>({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (field: keyof FormData, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = contactSchema.safeParse(form);
    if (!result.success) {
      const fieldErrors: FormErrors = {};
      result.error.issues.forEach((issue) => {
        const field = issue.path[0] as keyof FormData;
        fieldErrors[field] = issue.message;
      });
      setErrors(fieldErrors);
      return;
    }
    setErrors({});
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setForm({ name: "", email: "", message: "" });
    }, 3000);
  };

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass rounded-2xl p-10 text-center"
      >
        <CheckCircle className="text-primary mx-auto mb-4" size={48} />
        <h4 className="text-xl font-bold text-foreground mb-2">Message Sent!</h4>
        <p className="text-sm text-muted-foreground">Thanks for reaching out. I'll get back to you soon.</p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="glass rounded-2xl p-8 space-y-5">
      <div>
        <label className="text-xs font-mono text-muted-foreground mb-1.5 block">Name</label>
        <input
          type="text"
          value={form.name}
          onChange={(e) => handleChange("name", e.target.value)}
          className="w-full bg-secondary text-foreground rounded-lg px-4 py-3 text-sm outline-none border border-transparent focus:border-primary/50 transition-colors placeholder:text-muted-foreground/50"
          placeholder="Your name"
        />
        {errors.name && <p className="text-xs text-destructive mt-1">{errors.name}</p>}
      </div>
      <div>
        <label className="text-xs font-mono text-muted-foreground mb-1.5 block">Email</label>
        <input
          type="email"
          value={form.email}
          onChange={(e) => handleChange("email", e.target.value)}
          className="w-full bg-secondary text-foreground rounded-lg px-4 py-3 text-sm outline-none border border-transparent focus:border-primary/50 transition-colors placeholder:text-muted-foreground/50"
          placeholder="you@example.com"
        />
        {errors.email && <p className="text-xs text-destructive mt-1">{errors.email}</p>}
      </div>
      <div>
        <label className="text-xs font-mono text-muted-foreground mb-1.5 block">Message</label>
        <textarea
          value={form.message}
          onChange={(e) => handleChange("message", e.target.value)}
          rows={4}
          className="w-full bg-secondary text-foreground rounded-lg px-4 py-3 text-sm outline-none border border-transparent focus:border-primary/50 transition-colors resize-none placeholder:text-muted-foreground/50"
          placeholder="Your message..."
        />
        {errors.message && <p className="text-xs text-destructive mt-1">{errors.message}</p>}
      </div>
      <button
        type="submit"
        className="w-full inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-lg font-semibold text-sm glow-btn transition-all duration-300"
      >
        <Send size={16} />
        Send Message
      </button>
    </form>
  );
};

export default ContactForm;
