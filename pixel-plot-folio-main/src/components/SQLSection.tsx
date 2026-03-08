import { motion } from "framer-motion";

const sqlCode = `SELECT pizza_category,
       SUM(total_price) AS revenue
FROM pizza_sales
GROUP BY pizza_category
ORDER BY revenue DESC;`;

const SQLSection = () => {
  return (
    <section className="py-20 border-b border-border">
      <div className="container mx-auto px-4 max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-bold mb-2">SQL Showcase</h2>
          <div className="h-1 w-16 bg-accent rounded-full mb-8" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="code-window"
        >
          {/* Window chrome */}
          <div className="flex items-center gap-2 px-4 py-3 bg-[hsl(224_50%_8%)]">
            <div className="w-3 h-3 rounded-full bg-[hsl(0_84%_60%)]" />
            <div className="w-3 h-3 rounded-full bg-[hsl(38_92%_50%)]" />
            <div className="w-3 h-3 rounded-full bg-[hsl(142_71%_45%)]" />
            <span className="ml-3 text-xs text-[hsl(218_11%_65%)] font-mono">pizza_revenue.sql</span>
          </div>
          {/* Code content */}
          <div className="bg-[hsl(224_71%_4%)] p-6 overflow-x-auto">
            <pre className="font-mono text-sm leading-relaxed">
              <code>
                {sqlCode.split("\n").map((line, i) => (
                  <div key={i} className="flex">
                    <span className="w-8 text-right mr-6 text-[hsl(218_11%_35%)] select-none">{i + 1}</span>
                    <span className="text-[hsl(210_40%_90%)]">
                      {line.split(/\b/).map((token, j) => {
                        const keywords = ["SELECT", "FROM", "GROUP", "BY", "ORDER", "DESC", "AS", "SUM"];
                        if (keywords.includes(token.toUpperCase())) {
                          return <span key={j} className="text-[hsl(239_84%_75%)] font-semibold">{token}</span>;
                        }
                        return <span key={j}>{token}</span>;
                      })}
                    </span>
                  </div>
                ))}
              </code>
            </pre>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default SQLSection;
