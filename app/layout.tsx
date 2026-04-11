import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'SVANI GROUPS | Premium Deep Cleaning, Tiling & Construction',
  description: 'Expert deep cleaning, tiling, epoxy grouting, furniture & building construction in Bengaluru since 2019.',
  icons: {
    icon: '/assets/logo.png',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-[#f8faf5] text-gray-800 antialiased">
        {children}
      </body>
    </html>
  );
}