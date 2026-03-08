import { motion } from "framer-motion";
import { Mail, Linkedin, Github } from "lucide-react";

const contacts = [
  {
    icon: Mail,
    label: "Email",
    value: "singhutkarshpratap90@gmail.com",
    href: "mailto:singhutkarshpratap90@gmail.com",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "utkarsh-pratap-singh",
    href: "https://linkedin.com/in/utkarsh-pratap-singh",
  },
  {
    icon: Github,
    label: "GitHub",
    value: "thakurutkars",
    href: "https://github.com/thakurutkars",
  },
];

const ContactSection = () => {
  return (
    <section id="contact" className="py-20">
      <div className="container mx-auto px-4 max-w-2xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-bold mb-2">Get In Touch</h2>
          <div className="h-1 w-16 bg-primary rounded-full mx-auto mb-8" />
          <p className="text-muted-foreground mb-10">
            Interested in collaborating or have a question? Feel free to reach out!
          </p>
        </motion.div>

        <div className="space-y-4">
          {contacts.map((c, i) => (
            <motion.a
              key={c.label}
              href={c.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ x: 4 }}
              className="flex items-center gap-4 p-4 rounded-xl bg-card border border-border card-glow hover:border-primary/30 transition-colors"
            >
              <c.icon size={20} className="text-primary shrink-0" />
              <div className="text-left">
                <div className="text-xs text-muted-foreground">{c.label}</div>
                <div className="text-sm font-medium">{c.value}</div>
              </div>
            </motion.a>
          ))}
        </div>

        <p className="mt-16 text-xs text-muted-foreground">
          © {new Date().getFullYear()} Utkarsh Pratap Singh. Built with passion for data.
        </p>
      </div>
    </section>
  );
};

export default ContactSection;
