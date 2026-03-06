import type {Metadata} from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import { Nav } from "@/components/nav";
import { FirebaseClientProvider } from "@/firebase/client-provider";
import { AdScripts } from "@/components/ad-scripts";

export const metadata: Metadata = {
  title: 'GradNova AI | STUDENT CAREER HUB',
  description: 'Advanced academic hub for career exploration, academic planning, and resume building.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <meta name="monetag" content="962f2b4c5d14ece9c9cba2c34543c2a9" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&display=swap" rel="stylesheet" />
        <script src="https://5gvci.com/act/files/tag.min.js?z=10683253" data-cfasync="false" async></script>
      </head>
      <body className="font-body antialiased bg-background text-foreground selection:bg-primary/30 selection:text-primary">
        <FirebaseClientProvider>
          <div className="flex flex-col min-h-screen relative">
            <Nav />
            <main className="flex-1 flex flex-col min-h-0 pb-32 md:pb-36">
              {children}
            </main>
          </div>
          <Toaster />
          <AdScripts />
        </FirebaseClientProvider>
      </body>
    </html>
  );
}
