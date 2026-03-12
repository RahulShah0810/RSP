import { motion } from "framer-motion";
import { Building2, Calendar } from "lucide-react";

const experiences = [
  {
    role: "Software Engineer",
    company: "Unique IT Solution",
    location: "Ahmedabad, India",
    period: "June 2024 – Present",
    bullets: [
      "Developed high-performance, scalable RESTful APIs in .NET Core for mobile application support, implementing JWT-based authentication, RBAC, and seamless integration to ensure secure access.",
      "Integrated third-party libraries like Hangfire for background jobs, Firebase push notifications, and OTP-based login to enhance user experience and security.",
    ],
    current: true,
  },
  {
    role: "Trainee Software Engineer",
    company: "Tatvasoft",
    location: "Ahmedabad, India",
    period: "January 2024 – June 2024",
    bullets: [
      "Developed proficiency in front-end technologies (HTML, CSS, JavaScript) and gained expertise in .NET framework, repository patterns, and project structure for building scalable applications.",
      "Designed and optimized databases using PostgreSQL and SQL Server to support enterprise-level projects.",
    ],
    current: false,
  },
];

export function Experience() {
  return (
    <section id="experience" className="py-20 sm:py-24 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-12 sm:mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
            Experience
          </h2>
          <p className="text-muted-foreground text-base sm:text-lg">
            My professional journey so far.
          </p>
        </motion.div>

        <div className="relative border-l-2 border-border/50 ml-3 sm:ml-4 space-y-10 sm:space-y-12 pl-6 sm:pl-10">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: index * 0.2 }}
              className="relative"
            >
              {/* Timeline dot */}
              <div className="absolute -left-[37px] sm:-left-[45px] top-2 h-4 w-4 sm:h-5 sm:w-5 rounded-full border-4 border-background bg-primary shadow-sm shadow-primary/40" />

              <div className="glass-card p-5 sm:p-8 rounded-2xl sm:rounded-3xl relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-4 relative z-10">
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-foreground mb-1">
                      {exp.role}
                    </h3>
                    <div className="flex items-center gap-2 text-primary font-medium text-sm sm:text-base">
                      <Building2 className="w-4 h-4 shrink-0" />
                      {exp.company} &mdash; {exp.location}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-xs sm:text-sm text-muted-foreground bg-secondary/50 px-3 py-1 rounded-full w-fit whitespace-nowrap">
                    <Calendar className="w-3.5 h-3.5 shrink-0" />
                    {exp.period}
                  </div>
                </div>

                <ul className="space-y-2 relative z-10">
                  {exp.bullets.map((point, i) => (
                    <li
                      key={i}
                      className="flex gap-2 text-muted-foreground text-sm sm:text-base leading-relaxed"
                    >
                      <span className="text-primary mt-1.5 shrink-0 text-xs">●</span>
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
