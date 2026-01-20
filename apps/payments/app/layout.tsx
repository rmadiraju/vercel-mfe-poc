import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Payments UI',
  description: 'Payments microfrontend application',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
