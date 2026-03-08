import { motion } from "framer-motion";
import { GraduationCap, Target, Lightbulb } from "lucide-react";

const AboutSection = () => {
  return (
    <section id="about" className="py-20 border-b border-border">
      <div className="container mx-auto px-4 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-bold mb-2">About Me</h2>
          <div className="h-1 w-16 bg-primary rounded-full mb-8" />
          <p className="text-lg text-muted-foreground leading-relaxed mb-10">
            B.Tech Information Technology student at AKGEC, Ghaziabad, passionate about data analytics and dashboard development. Experienced in building automated Power BI dashboards, processing 10,000+ records, and optimizing data workflows. Skilled in Python, SQL, Power BI, and Excel.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            { icon: GraduationCap, title: "Education", desc: "B.Tech in Information Technology at AKGEC, Ghaziabad (2022–Present)." },
            { icon: Target, title: "Focus", desc: "Data Analytics, Dashboard Development & KPI Analysis." },
            { icon: Lightbulb, title: "Approach", desc: "Turning raw data into actionable insights — reduced reporting time by 40%." },
          ].map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-6 rounded-2xl bg-card border border-border card-glow"
            >
              <item.icon size={24} className="text-primary mb-3" />
              <h3 className="font-semibold mb-2">{item.title}</h3>
              <p className="text-sm text-muted-foreground">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
