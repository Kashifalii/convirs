import type { Metadata } from 'next';
import { Inter, Poppins } from 'next/font/google';
// @ts-expect-error - CSS imports are handled by Next.js
import './globals.css';
const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-poppins',
});
export const metadata: Metadata = {
  title: 'Convirs | Local Businesses Run Better and Grow',
  description:
    'Custom software, websites and marketing for local businesses in Southwest Missouri.',
  icons: {
    icon: '/logo.png',
  },
  openGraph: {
    title: 'Convirs',
    description: 'Helping local businesses run better and grow.',
    type: 'website',
  },
};
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable}`}>
      <body>{children}</body>
    </html>
  );
}
