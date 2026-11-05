import { Link } from "wouter";

export default function Footer() {
  return (
    <footer className="bg-background border-t border-white/10 py-8 mt-auto">
      <div className="container mx-auto px-6 text-center text-muted-foreground space-y-2">
        <p>© {new Date().getFullYear()} Vishwa R P. All rights reserved.</p>
        <Link href="/admin/login" asChild>
          <a className="text-xs opacity-60 transition-opacity hover:opacity-100 hover:text-primary">
            Admin Login
          </a>
        </Link>
      </div>
    </footer>
  );
}
