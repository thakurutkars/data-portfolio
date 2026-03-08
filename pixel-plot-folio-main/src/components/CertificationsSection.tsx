import { motion } from "framer-motion";
import { Award } from "lucide-react";

const certifications = [
  { title: "Data Analyst Bootcamp" },
  { title: "Introduction to Data Science — Infosys Springboard" },
  { title: "UI/UX Design Certification — CODSOFT" },
];

const CertificationsSection = () => {
  return (
    <section id="certifications" className="py-20 border-b border-border">
      <div className="container mx-auto px-4 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-bold mb-2">Certifications</h2>
          <div className="h-1 w-16 bg-primary rounded-full mb-10" />
        </motion.div>

        <div className="grid sm:grid-cols-3 gap-4">
          {certifications.map((cert, i) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -3 }}
              className="flex items-start gap-3 p-5 rounded-2xl bg-card border border-border card-glow transition-all duration-300"
            >
              <Award size={20} className="text-accent mt-0.5 shrink-0" />
              <span className="text-sm font-medium">{cert.title}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CertificationsSection;
