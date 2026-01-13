export default function Footer() {
  return (
    <footer className="bg-background border-t border-white/10 py-8 mt-auto">
      <div className="container mx-auto px-6 text-center text-muted-foreground">
        <p>© {new Date().getFullYear()} Vishwa R P. All rights reserved.</p>
        <p className="text-sm mt-2">Built with passion for Engineering & Design.</p>
      </div>
    </footer>
  );
}
