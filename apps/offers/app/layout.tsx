import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Offers UI',
  description: 'Offers microfrontend application',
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
