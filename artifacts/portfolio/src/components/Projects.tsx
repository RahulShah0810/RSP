import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import { TiltCard } from "./TiltCard";

const projects = [
  {
    title: "Hallo Doc",
    description: "Comprehensive ERP for healthcare offering real-time tracking, role-based access control, and dynamic appointment scheduling.",
    stack: [".NET Core", "SQL Server", "SignalR"],
    link: "#",
    github: "#",
    color: "from-blue-500/20 to-purple-500/20"
  },
  {
    title: "Inventory-Order Management",
    description: "Role-based inventory system featuring real-time Firebase Cloud Messaging notifications and robust barcode integration.",
    stack: [".NET Core", "PostgreSQL", "Firebase"],
    link: "#",
    github: "#",
    color: "from-emerald-500/20 to-teal-500/20"
  },
  {
    title: "Tiles Finders",
    description: "Interactive 3D platform for browsing products with 360° product views and deep Pinterest API integration.",
    stack: [".NET Core", "JavaScript", "Pinterest API"],
    link: "#",
    github: "#",
    color: "from-orange-500/20 to-red-500/20"
  }
];

export function Projects() {
  return (
    <section id="projects" className="py-24 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">Featured Work</h2>
          <p className="text-muted-foreground text-lg">Selected projects that showcase my technical expertise.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: index * 0.1 }}
            >
              <TiltCard className="h-full">
                <div className="glass-card h-full rounded-3xl p-8 flex flex-col relative overflow-hidden group">
                  {/* Decorative background blob */}
                  <div className={`absolute -right-20 -top-20 w-40 h-40 bg-gradient-to-br ${project.color} rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700 ease-out`} />
                  
                  <div className="relative z-10 flex-1">
                    <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">{project.title}</h3>
                    <p className="text-muted-foreground mb-6 line-clamp-3">
                      {project.description}
                    </p>
                    
                    <div className="flex flex-wrap gap-2 mb-8">
                      {project.stack.map(tech => (
                        <span key={tech} className="px-3 py-1 rounded-full bg-secondary text-secondary-foreground text-xs font-medium">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center gap-4 relative z-10 mt-auto pt-6 border-t border-border/50">
                    <a href={project.link} className="flex items-center gap-2 text-sm font-semibold hover:text-primary transition-colors">
                      <ExternalLink className="w-4 h-4" /> Live Demo
                    </a>
                    <a href={project.github} className="flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-foreground transition-colors ml-auto">
                      <Github className="w-4 h-4" /> Code
                    </a>
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
