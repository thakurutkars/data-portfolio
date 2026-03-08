import { motion } from "framer-motion";
import { Briefcase, Calendar } from "lucide-react";

const experiences = [
  {
    title: "Data Analyst Intern (Project-Based)",
    company: "Remote",
    year: "2025",
    points: [
      "Built automated Power BI dashboards for HR analytics, reducing reporting time by 40%.",
      "Processed and validated 10,000+ records using SQL and Python.",
      "Developed reusable scripts cutting manual data preparation by 60%.",
      "Optimized data workflows saving 3–5 hours per week.",
    ],
  },
];

const ExperienceSection = () => {
  return (
    <section id="experience" className="py-20 border-b border-border">
      <div className="container mx-auto px-4 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-bold mb-2">Experience</h2>
          <div className="h-1 w-16 bg-accent rounded-full mb-10" />
        </motion.div>

        <div className="space-y-6">
          {experiences.map((exp, i) => (
            <motion.div
              key={exp.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-6 rounded-2xl bg-card border border-border card-glow"
            >
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-3 gap-2">
                <div className="flex items-center gap-3">
                  <Briefcase size={20} className="text-primary shrink-0" />
                  <div>
                    <h3 className="font-semibold">{exp.title}</h3>
                    <p className="text-sm text-muted-foreground">{exp.company}</p>
                  </div>
                </div>
                <span className="flex items-center gap-1.5 text-xs text-muted-foreground bg-muted px-3 py-1 rounded-full w-fit">
                  <Calendar size={12} />
                  {exp.year}
                </span>
              </div>
              <ul className="space-y-1.5 ml-8">
                {exp.points.map((point, j) => (
                  <li key={j} className="text-sm text-muted-foreground flex items-start gap-2">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                    {point}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
