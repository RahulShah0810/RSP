import { useState } from "react";
import { motion } from "framer-motion";
import { Send, MapPin, Mail, Linkedin, Github, Phone } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export function Contact() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      toast({
        title: "Message sent successfully!",
        description: "Thanks for reaching out. I'll get back to you soon.",
      });
      (e.target as HTMLFormElement).reset();
    }, 1000);
  };

  return (
    <section id="contact" className="py-20 sm:py-24 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold tracking-tighter mb-5 sm:mb-6">
              Let's Build Something{" "}
              <span className="text-primary">Together.</span>
            </h2>
            <p className="text-base sm:text-lg text-muted-foreground mb-8 sm:mb-10 max-w-md">
              I'm currently available for new opportunities. Whether you have a
              question or just want to say hi, I'll try my best to get back to
              you!
            </p>

            <div className="space-y-5 mb-10">
              <div className="flex items-center gap-4 text-foreground">
                <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full glass flex items-center justify-center text-primary shrink-0">
                  <Mail className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <div>
                  <p className="text-xs sm:text-sm text-muted-foreground font-medium mb-0.5">
                    Email
                  </p>
                  <a
                    href="mailto:rahul0810shah@gmail.com"
                    className="font-semibold hover:text-primary transition-colors text-sm sm:text-base break-all"
                  >
                    rahul0810shah@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4 text-foreground">
                <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full glass flex items-center justify-center text-primary shrink-0">
                  <Phone className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <div>
                  <p className="text-xs sm:text-sm text-muted-foreground font-medium mb-0.5">
                    Phone
                  </p>
                  <a
                    href="tel:+919898336566"
                    className="font-semibold hover:text-primary transition-colors text-sm sm:text-base"
                  >
                    +91 98983 36566
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4 text-foreground">
                <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full glass flex items-center justify-center text-primary shrink-0">
                  <MapPin className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <div>
                  <p className="text-xs sm:text-sm text-muted-foreground font-medium mb-0.5">
                    Location
                  </p>
                  <p className="font-semibold text-sm sm:text-base">
                    Ahmedabad, Gujarat, India
                  </p>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <a
                href="https://www.linkedin.com/in/rahul0810shah/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 sm:w-12 sm:h-12 rounded-full border border-border flex items-center justify-center hover:bg-secondary hover:text-primary hover:border-primary/40 transition-all hover:-translate-y-1 duration-200"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4 sm:w-5 sm:h-5" />
              </a>
              <a
                href="https://github.com/RahulShah0810"
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 sm:w-12 sm:h-12 rounded-full border border-border flex items-center justify-center hover:bg-secondary hover:text-primary hover:border-primary/40 transition-all hover:-translate-y-1 duration-200"
                aria-label="GitHub"
              >
                <Github className="w-4 h-4 sm:w-5 sm:h-5" />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <form
              onSubmit={handleSubmit}
              className="glass-card p-6 sm:p-8 rounded-2xl sm:rounded-3xl flex flex-col gap-5"
            >
              <div className="flex flex-col gap-1.5">
                <label htmlFor="name" className="text-sm font-medium ml-1">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  required
                  className="w-full px-4 py-3.5 sm:px-5 sm:py-4 rounded-xl bg-background/50 border border-border focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all placeholder:text-muted-foreground/50 text-sm sm:text-base"
                  placeholder="John Doe"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="email" className="text-sm font-medium ml-1">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  required
                  className="w-full px-4 py-3.5 sm:px-5 sm:py-4 rounded-xl bg-background/50 border border-border focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all placeholder:text-muted-foreground/50 text-sm sm:text-base"
                  placeholder="john@example.com"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="message" className="text-sm font-medium ml-1">
                  Message
                </label>
                <textarea
                  id="message"
                  required
                  rows={4}
                  className="w-full px-4 py-3.5 sm:px-5 sm:py-4 rounded-xl bg-background/50 border border-border focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all placeholder:text-muted-foreground/50 resize-none text-sm sm:text-base"
                  placeholder="How can I help you?"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full mt-1 flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-primary text-primary-foreground font-semibold shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 active:scale-[0.98] transition-all duration-200 disabled:opacity-70 disabled:pointer-events-none text-sm sm:text-base"
              >
                {isSubmitting ? "Sending..." : "Send Message"}
                {!isSubmitting && <Send className="w-4 h-4 ml-1" />}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
