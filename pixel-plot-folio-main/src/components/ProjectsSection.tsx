import { motion } from "framer-motion";
import { ExternalLink, Database, PieChart, LayoutDashboard, Brain } from "lucide-react";

const projects = [
  {
    title: "Digital Twin Database",
    desc: "Designed normalized relational schema and ETL pipelines for CSV data integration. Optimized SQL queries improving performance by 25%.",
    tech: ["SQLite", "Python"],
    icon: Database,
    color: "text-primary",
  },
  {
    title: "Pizza Sales Management Dashboard",
    desc: "Analyzed 4,800+ sales records to identify revenue drivers and peak order times. Built interactive dashboards improving promotional decision accuracy by 30%.",
    tech: ["SQL", "Excel"],
    icon: PieChart,
    color: "text-secondary",
  },
  {
    title: "Business Insights Dashboards",
    desc: "Developed 6 dashboards across Sales, Finance, and Marketing domains. Automated reporting workflows reducing monthly effort by 50%.",
    tech: ["Power BI", "Tableau"],
    icon: LayoutDashboard,
    color: "text-accent",
  },
  {
    title: "Student Performance Prediction",
    desc: "Built a Logistic Regression model achieving 84% accuracy. Performed feature engineering, preprocessing, and evaluation.",
    tech: ["Python", "Logistic Regression"],
    icon: Brain,
    color: "text-primary",
  },
];

const ProjectsSection = () => {
  return (
    <section id="projects" className="py-20 border-b border-border">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-bold mb-2">Projects</h2>
          <div className="h-1 w-16 bg-primary rounded-full mb-10" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -4 }}
              className="group p-6 rounded-2xl bg-card border border-border card-glow transition-all duration-300 hover:border-primary/30"
            >
              <div className="flex items-start justify-between mb-4">
                <p.icon size={28} className={p.color} />
                <ExternalLink size={16} className="text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <h3 className="text-lg font-semibold mb-2">{p.title}</h3>
              <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{p.desc}</p>
              <div className="flex flex-wrap gap-2">
                {p.tech.map((t) => (
                  <span key={t} className="px-3 py-1 text-xs font-medium rounded-full bg-muted text-muted-foreground">
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
