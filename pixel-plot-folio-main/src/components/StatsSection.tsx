import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { FolderKanban, Database, LayoutDashboard, Award } from "lucide-react";

const stats = [
  { icon: FolderKanban, label: "Projects Completed", value: 4, suffix: "", color: "text-primary" },
  { icon: Database, label: "Records Processed", value: 10000, suffix: "+", color: "text-secondary" },
  { icon: LayoutDashboard, label: "Dashboards Created", value: 6, suffix: "", color: "text-accent" },
  { icon: Award, label: "Certifications", value: 3, suffix: "", color: "text-primary" },
];

function AnimatedCounter({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    const duration = 1500;
    const steps = 40;
    const increment = target / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [inView, target]);

  return (
    <span ref={ref}>
      {target >= 10000 ? count.toLocaleString() : count}
      {suffix}
    </span>
  );
}

const StatsSection = () => {
  return (
    <section id="stats" className="py-20 border-b border-border">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center p-6 rounded-2xl bg-card border border-border card-glow"
            >
              <stat.icon size={28} className={`mx-auto mb-3 ${stat.color}`} />
              <div className="text-3xl font-bold mb-1">
                <AnimatedCounter target={stat.value} suffix={stat.suffix} />
              </div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
