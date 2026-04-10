import type { Metadata } from "next";
import "./globals.css";
import { AuthProvider } from "@/components/AuthContext";
import FloatingNav from "@/components/FloatingNav";

export const metadata: Metadata = {
  title: "Product Motion — University of Michigan",
  description: "The PM club that actually gets you placed. Mentorship, projects, and community at Michigan.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet" />
      </head>
      <body>
        <AuthProvider>
          <FloatingNav />
          <main style={{ maxWidth: 1080, margin: '0 auto', padding: '0 24px' }}>
            {children}
          </main>
          <footer style={{ borderTop: '1px solid var(--border)', marginTop: 80 }}>
            <div style={{
              maxWidth: 1080, margin: '0 auto', padding: '28px 24px',
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              flexWrap: 'wrap', gap: 16,
            }}>
              <div style={{ fontSize: 13, color: 'var(--text3)' }}>
                © 2026 Product Motion · University of Michigan
              </div>
              <div style={{ fontSize: 13, color: 'var(--text3)', display: 'flex', gap: 20 }}>
                <a href="mailto:product.motion.umich@gmail.com" style={{ color: 'var(--accent)', textDecoration: 'none' }}>product.motion.umich@gmail.com</a>
                <span>Ann Arbor · Est. 2024</span>
              </div>
            </div>
          </footer>
        </AuthProvider>
      </body>
    </html>
  );
}
