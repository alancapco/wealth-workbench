import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { AppProvider } from '@/lib/app-context';
import { AppChrome } from '@/components/AppChrome';
import { CopilotProvider } from '@/lib/copilot/CopilotContext';
import { CopilotWidget } from '@/components/copilot/CopilotWidget';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'WM Workbench',
  description: 'Relationship Manager Workbench — live book, advice and governance',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <AppProvider>
          <CopilotProvider>
            <AppChrome>{children}</AppChrome>
            <CopilotWidget />
          </CopilotProvider>
        </AppProvider>
      </body>
    </html>
  );
}
