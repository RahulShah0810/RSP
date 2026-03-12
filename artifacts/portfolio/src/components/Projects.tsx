import { motion } from "framer-motion";
import { Github } from "lucide-react";
import { TiltCard } from "./TiltCard";

const projects = [
  {
    title: "Hallo Doc",
    description:
      "Comprehensive ERP platform for doctors, patients, and admins. Includes end-to-end case tracking with multiple statuses, location tracking, case scheduling, request assignment, spam blocking, and real-time updates.",
    stack: [".NET MVC", "PostgreSQL", "HTML/CSS/JS", "Git"],
    github: "https://github.com/RahulShah0810/HalloDoc",
    color: "from-blue-500/20 to-purple-500/20",
  },
  {
    title: "Inventory-Order Management",
    description:
      "Role-based system managing products, stock, and orders across Admin, Distributor, and Dealer levels. Features Firebase Cloud Messaging for real-time order status notifications and smooth supply chain operations.",
    stack: [".NET Web API", "PostgreSQL", "Firebase", "Postman"],
    github: "https://github.com/RahulShah0810/Inventory-Order-Management",
    color: "from-emerald-500/20 to-teal-500/20",
  },
  {
    title: "Tiles Finders",
    description:
      "Tile-specific 3D platform for manufacturers, wholesalers, and dealers to showcase products with 360° mockup views and direct Pinterest upload via Pinterest API. Includes virtual showrooms and comprehensive admin panel.",
    stack: [".NET MVC", "SQL Server", "Dapper", "Pinterest API"],
    github: "https://github.com/RahulShah0810/TilesFinder",
    color: "from-orange-500/20 to-red-500/20",
  },
];

export function Projects() {
  return (
    <section id="projects" className="py-20 sm:py-24 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-12 sm:mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
            Featured Work
          </h2>
          <p className="text-muted-foreground text-base sm:text-lg">
            Selected projects that showcase my technical expertise.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: index * 0.1 }}
            >
              <TiltCard className="h-full">
                <div className="glass-card h-full rounded-3xl p-6 sm:p-8 flex flex-col relative overflow-hidden group">
                  {/* Decorative background blob */}
                  <div
                    className={`absolute -right-20 -top-20 w-40 h-40 bg-gradient-to-br ${project.color} rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700 ease-out`}
                  />

                  <div className="relative z-10 flex-1">
                    <h3 className="text-xl sm:text-2xl font-bold mb-3 group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-muted-foreground mb-5 sm:mb-6 text-sm sm:text-base leading-relaxed">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-6 sm:mb-8">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 rounded-full bg-secondary text-secondary-foreground text-xs font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center relative z-10 mt-auto pt-5 border-t border-border/50">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-foreground transition-colors"
                    >
                      <Github className="w-4 h-4" />
                      View on GitHub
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
