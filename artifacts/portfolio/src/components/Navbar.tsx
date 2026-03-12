import { useState, useEffect } from "react";
import { Moon, Sun, Monitor } from "lucide-react";
import { cn } from "@/lib/utils";
import { useTheme } from "@/hooks/use-theme";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const { theme, setTheme, accent, setAccent } = useTheme();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Experience", href: "#experience" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled ? "py-4" : "py-6"
      )}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <nav className={cn(
          "flex items-center justify-between rounded-full px-6 py-3 transition-all duration-500",
          scrolled ? "glass shadow-lg shadow-black/5" : "bg-transparent"
        )}>
          {/* Logo */}
          <a href="#" className="font-display font-bold text-xl tracking-tighter hover:text-primary transition-colors">
            RS<span className="text-primary">.</span>
          </a>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8">
            <ul className="flex items-center gap-6 text-sm font-medium text-muted-foreground">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="hover:text-foreground transition-colors">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
            
            <div className="w-px h-6 bg-border" />
            
            {/* Theme Controls */}
            <div className="flex items-center gap-4">
              {/* Color Picker */}
              <div className="flex items-center gap-1.5 p-1 rounded-full bg-secondary/50 border border-border/50">
                <button 
                  onClick={() => setAccent("blue")}
                  className={cn("w-4 h-4 rounded-full bg-[#3B82F6] transition-transform", accent === "blue" && "scale-125 ring-2 ring-offset-2 ring-offset-background ring-[#3B82F6]")}
                  aria-label="Electric Blue"
                />
                <button 
                  onClick={() => setAccent("green")}
                  className={cn("w-4 h-4 rounded-full bg-[#10B981] transition-transform", accent === "green" && "scale-125 ring-2 ring-offset-2 ring-offset-background ring-[#10B981]")}
                  aria-label="Emerald Green"
                />
                <button 
                  onClick={() => setAccent("orange")}
                  className={cn("w-4 h-4 rounded-full bg-[#F97316] transition-transform", accent === "orange" && "scale-125 ring-2 ring-offset-2 ring-offset-background ring-[#F97316]")}
                  aria-label="Sunset Orange"
                />
              </div>

              {/* Dark Mode Toggle */}
              <button
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className="p-2 rounded-full hover:bg-secondary transition-colors text-muted-foreground hover:text-foreground"
                aria-label="Toggle theme"
              >
                {theme === "dark" ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
}
