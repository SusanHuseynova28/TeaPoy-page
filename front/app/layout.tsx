import { ReactNode } from 'react';
import './globals.css';

export const metadata = {
  title: 'My App',
  description: 'Next.js Application',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <main>
          {children}
        </main>
      </body>
    </html>
  );
}