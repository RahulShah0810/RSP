export function Footer() {
  return (
    <footer className="py-8 border-t border-border/50 text-center">
      <div className="max-w-6xl mx-auto px-4">
        <p className="text-muted-foreground text-sm font-medium">
          Built with <span className="text-red-500 animate-pulse inline-block">♥</span> by Rahul Shah &copy; {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  );
}
