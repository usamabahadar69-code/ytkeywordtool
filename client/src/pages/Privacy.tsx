import { Link } from "wouter";
import Footer from "@/components/Footer";

export default function Privacy() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <div className="flex-1">
        <div className="max-w-4xl mx-auto px-4 py-12">
          <Link href="/" className="text-sm text-red-500 hover:text-red-400 hover:underline mb-6 inline-block" data-testid="link-home">
            ← Back to Keyword Tool
          </Link>
        <h1 className="text-3xl font-bold mb-4">Privacy Policy</h1>
        <p className="text-sm text-muted-foreground mb-8"><strong>Last updated:</strong> October 17, 2025</p>

        <div className="space-y-6">
          <p>YT Keyword Generator (<a href="https://ytubekeywordgen.com" className="text-primary hover:underline">https://ytubekeywordgen.com</a>) respects your privacy and is committed to protecting it.</p>

          <section>
            <h2 className="text-2xl font-semibold mb-3">1. Information We Collect</h2>
            <p>We do not collect, store, or process any personal data. User input is processed only for generating keyword results and not stored or shared.</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-3">2. Cookies and Analytics</h2>
            <p>We do not use cookies to track personal activity. Basic, anonymous analytics may be collected by our hosting provider for performance monitoring only.</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-3">3. Use of Data</h2>
            <p>Any non-personal data collected is used solely to improve site functionality. We never sell or share user data.</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-3">4. Third-Party Links</h2>
            <p>Our site may contain links to third-party sites like YouTube. We are not responsible for their privacy policies or content.</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-3">5. Data Security</h2>
            <p>We use secure (HTTPS) connections to ensure safe browsing and protect data exchanges.</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-3">6. Children's Privacy</h2>
            <p>Our tool is not directed at children under 13. We do not knowingly collect data from minors.</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-3">7. Contact Us</h2>
            <p>If you have questions, please email us at <a href="mailto:jacknaam321@gmail.com" className="text-primary hover:underline">jacknaam321@gmail.com</a>.</p>
          </section>
        </div>
      </div>
      </div>
      <Footer />
    </div>
  );
}
