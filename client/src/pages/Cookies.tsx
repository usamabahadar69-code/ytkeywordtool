import { Link } from "wouter";
import Footer from "@/components/Footer";

export default function Cookies() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <div className="flex-1">
        <div className="max-w-4xl mx-auto px-4 py-12">
          <Link href="/" className="text-sm text-red-500 hover:text-red-400 hover:underline mb-6 inline-block" data-testid="link-home">
            ← Back to Keyword Tool
          </Link>
        <h1 className="text-3xl font-bold mb-4">Cookie Policy</h1>
        <p className="text-sm text-muted-foreground mb-8"><strong>Last updated:</strong> October 17, 2025</p>

        <div className="space-y-6">
          <section>
            <h2 className="text-2xl font-semibold mb-3">1. What Are Cookies</h2>
            <p>Cookies are small text files stored on your device to help websites function. YT Keyword Generator does not use cookies for advertising or tracking.</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-3">2. How We Use Cookies</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>No tracking or advertising cookies are used.</li>
              <li>Some temporary session cookies may be created by the hosting provider for technical purposes.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-3">3. Managing Cookies</h2>
            <p>You can disable cookies in your browser settings at any time. The site will still function normally.</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-3">4. Third-Party Cookies</h2>
            <p>We do not use any third-party cookies such as Google Ads or Analytics.</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-3">5. Updates</h2>
            <p>This Cookie Policy may be updated periodically. Updates will appear on this page.</p>
          </section>
        </div>
      </div>
      </div>
      <Footer />
    </div>
  );
}
