import { motion } from "framer-motion";
import { GraduationCap, Calendar } from "lucide-react";

const education = [
  {
    degree: "B.Tech – Information Technology",
    institute: "AKGEC, Ghaziabad",
    year: "2022–Present",
  },
  {
    degree: "Senior Secondary (U.P. Board)",
    institute: "Swami Vivekanand Inter College, Kanpur",
    year: "82% (2022)",
  },
  {
    degree: "Secondary (CISCE)",
    institute: "Guru Har Rai Academy, Kanpur",
    year: "76% (2020)",
  },
];

const EducationSection = () => {
  return (
    <section id="education" className="py-20 border-b border-border">
      <div className="container mx-auto px-4 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-bold mb-2">Education</h2>
          <div className="h-1 w-16 bg-secondary rounded-full mb-10" />
        </motion.div>

        <div className="space-y-4">
          {education.map((edu, i) => (
            <motion.div
              key={edu.degree}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex items-start gap-4 p-5 rounded-2xl bg-card border border-border card-glow"
            >
              <GraduationCap size={22} className="text-primary mt-0.5 shrink-0" />
              <div className="flex-1">
                <h3 className="font-semibold">{edu.degree}</h3>
                <p className="text-sm text-muted-foreground">{edu.institute}</p>
              </div>
              <span className="flex items-center gap-1.5 text-xs text-muted-foreground bg-muted px-3 py-1 rounded-full whitespace-nowrap">
                <Calendar size={12} />
                {edu.year}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EducationSection;
