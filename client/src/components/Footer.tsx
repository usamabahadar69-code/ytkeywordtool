import { Link } from "wouter";

export default function Footer() {
  return (
    <footer className="border-t border-red-900/30 mt-auto bg-black/40">
      <div className="max-w-5xl mx-auto px-4 py-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <p className="text-yellow-600/60">© 2025 YT Keyword Generator. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link href="/terms" className="hover:text-foreground transition-colors" data-testid="link-terms">
              Terms of Service
            </Link>
            <span>|</span>
            <Link href="/privacy" className="hover:text-foreground transition-colors" data-testid="link-privacy">
              Privacy Policy
            </Link>
            <span>|</span>
            <Link href="/cookies" className="hover:text-foreground transition-colors" data-testid="link-cookies">
              Cookie Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
