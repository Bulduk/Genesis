import type {Metadata} from 'next';
import './globals.css'; // Global styles
import { ThemeProvider } from '@/components/theme-provider';
import { BottomNav } from '@/components/bottom-nav';
import { Web3Provider } from '@/components/web3-provider';

export const metadata: Metadata = {
  title: 'CLAWES - Social Prediction Market',
  description: 'Social Prediction Market powered by AI Agents',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen bg-background font-sans antialiased pb-20" suppressHydrationWarning>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
          <Web3Provider>
            <main className="max-w-md mx-auto min-h-screen border-x bg-card shadow-sm relative">
              {children}
            </main>
            <BottomNav />
          </Web3Provider>
        </ThemeProvider>
      </body>
    </html>
  );
}
