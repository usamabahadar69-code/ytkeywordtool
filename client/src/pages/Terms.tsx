import { Link } from "wouter";
import Footer from "@/components/Footer";

export default function Terms() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <div className="flex-1">
        <div className="max-w-4xl mx-auto px-4 py-12">
          <Link href="/" className="text-sm text-red-500 hover:text-red-400 hover:underline mb-6 inline-block" data-testid="link-home">
            ← Back to Keyword Tool
          </Link>
        <h1 className="text-3xl font-bold mb-4">Terms of Service</h1>
        <p className="text-sm text-muted-foreground mb-8"><strong>Last updated:</strong> October 17, 2025</p>

        <div className="space-y-6">
          <p>Welcome to <strong>YT Keyword Generator</strong> (<a href="https://ytubekeywordgen.com" className="text-primary hover:underline">https://ytubekeywordgen.com</a>).
          By using this website, you agree to the following Terms of Service. Please read carefully before using our tool.</p>

          <section>
            <h2 className="text-2xl font-semibold mb-3">1. Purpose of the Website</h2>
            <p>YT Keyword Generator provides keyword and tag suggestions based on public YouTube search data for SEO and content optimization purposes only.</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-3">2. Use of the Service</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>Use this tool only for lawful purposes.</li>
              <li>Do not use the tool to scrape or automate queries that violate YouTube's Terms of Service.</li>
              <li>This site does not download, copy, or modify YouTube videos or content.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-3">3. Intellectual Property</h2>
            <p>All content, design, and code are the property of YT Keyword Generator unless otherwise stated.</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-3">4. Disclaimer</h2>
            <p>YT Keyword Generator is not affiliated with YouTube or Google. Data shown is from publicly available YouTube search suggestions only.</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-3">5. Limitation of Liability</h2>
            <p>We are not liable for any loss or damage resulting from the use of this site.</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-3">6. Changes to Terms</h2>
            <p>We may update these Terms from time to time. Continued use of the site means you accept those updates.</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-3">7. Contact</h2>
            <p>For questions, email us at <a href="mailto:jacknaam321@gmail.com" className="text-primary hover:underline">jacknaam321@gmail.com</a>.</p>
          </section>
        </div>
      </div>
      </div>
      <Footer />
    </div>
  );
}
