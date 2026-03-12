import { motion } from "framer-motion";
import { Database, Code2, Server, GitBranch, TerminalSquare, Github, GraduationCap, Award } from "lucide-react";

export function BentoGrid() {
  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">Toolkit & Background</h2>
          <p className="text-muted-foreground text-lg">The technologies I use to build robust solutions.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-4 auto-rows-[160px] gap-4">
          {/* Main Tech Stack - Large Cell */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="glass-card md:col-span-2 md:row-span-2 rounded-3xl p-8 relative overflow-hidden group"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <TerminalSquare className="w-10 h-10 text-primary mb-6" />
            <h3 className="text-2xl font-bold mb-2">Core Stack</h3>
            <p className="text-muted-foreground mb-6">Specializing in building scalable enterprise architectures and high-performance backend systems.</p>
            <div className="flex flex-wrap gap-2">
              <span className="px-4 py-2 rounded-xl bg-primary/10 text-primary font-semibold text-sm border border-primary/20">C#</span>
              <span className="px-4 py-2 rounded-xl bg-primary/10 text-primary font-semibold text-sm border border-primary/20">.NET Core</span>
              <span className="px-4 py-2 rounded-xl bg-primary/10 text-primary font-semibold text-sm border border-primary/20">RESTful APIs</span>
            </div>
          </motion.div>

          {/* Database Cell */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="glass-card rounded-3xl p-6 flex flex-col justify-center"
          >
            <Database className="w-8 h-8 text-foreground mb-4" />
            <h4 className="font-bold mb-1">Databases</h4>
            <p className="text-sm text-muted-foreground">SQL Server, PostgreSQL</p>
          </motion.div>

          {/* Cloud/Auth Cell */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="glass-card rounded-3xl p-6 flex flex-col justify-center"
          >
            <Server className="w-8 h-8 text-foreground mb-4" />
            <h4 className="font-bold mb-1">Cloud & Auth</h4>
            <p className="text-sm text-muted-foreground">Firebase, JWT</p>
          </motion.div>

          {/* Education - Spans 2 cols */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="glass-card md:col-span-2 rounded-3xl p-8 flex items-center justify-between group overflow-hidden relative"
          >
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-2">
                <GraduationCap className="w-5 h-5 text-primary" />
                <h4 className="font-bold">Education</h4>
              </div>
              <h3 className="text-xl font-bold text-foreground">B.Tech Computer Engineering</h3>
              <p className="text-muted-foreground">LJIET • 2020–2024</p>
            </div>
            <div className="text-right relative z-10">
              <div className="text-3xl font-display font-bold text-primary">9.12</div>
              <p className="text-sm text-muted-foreground font-medium uppercase tracking-wider">CPI</p>
            </div>
          </motion.div>

          {/* Frontend/Tools Cell */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="glass-card rounded-3xl p-6 flex flex-col justify-center"
          >
            <Code2 className="w-8 h-8 text-foreground mb-4" />
            <h4 className="font-bold mb-1">Frontend</h4>
            <p className="text-sm text-muted-foreground">JavaScript, React</p>
          </motion.div>

          {/* GitHub Activity Cell */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="glass-card rounded-3xl p-6 flex flex-col justify-center group cursor-pointer hover:bg-primary hover:text-primary-foreground hover:border-transparent transition-colors duration-300"
            onClick={() => window.open('https://github.com/RahulShah0810', '_blank')}
          >
            <Github className="w-8 h-8 mb-4 group-hover:text-primary-foreground text-foreground transition-colors" />
            <h4 className="font-bold mb-1">GitHub</h4>
            <p className="text-sm text-muted-foreground group-hover:text-primary-foreground/80 transition-colors">View Activity &rarr;</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
