import { motion } from "framer-motion";
import { Building2, Calendar } from "lucide-react";

const experiences = [
  {
    role: "Software Engineer",
    company: "Unique IT Solution",
    period: "2023 – Present",
    description: "Developed RESTful APIs with .NET Core, implemented JWT authentication, worked with SQL Server and PostgreSQL, and integrated Firebase Cloud Messaging for real-time notifications.",
    current: true
  },
  {
    role: "Trainee Software Engineer",
    company: "Tatvasoft",
    period: "2022 – 2023",
    description: "Learned enterprise development patterns, contributed to full-stack features, and collaborated with senior engineers on complex software architectures.",
    current: false
  }
];

export function Experience() {
  return (
    <section id="experience" className="py-24 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">Experience</h2>
          <p className="text-muted-foreground text-lg">My professional journey so far.</p>
        </motion.div>

        <div className="relative border-l border-border/50 ml-4 md:ml-0 md:pl-8 space-y-12">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: index * 0.2 }}
              className="relative pl-8 md:pl-0"
            >
              {/* Timeline Dot */}
              <div className="absolute -left-[41px] md:-left-[41px] top-1 h-5 w-5 rounded-full border-4 border-background bg-primary shadow-sm" />
              
              <div className="glass-card p-6 md:p-8 rounded-3xl relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-4 relative z-10">
                  <div>
                    <h3 className="text-xl font-bold text-foreground mb-1">{exp.role}</h3>
                    <div className="flex items-center gap-2 text-primary font-medium">
                      <Building2 className="w-4 h-4" />
                      {exp.company}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground bg-secondary/50 px-3 py-1 rounded-full w-fit">
                    <Calendar className="w-4 h-4" />
                    {exp.period}
                  </div>
                </div>
                
                <p className="text-muted-foreground leading-relaxed relative z-10">
                  {exp.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
