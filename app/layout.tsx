import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://yashpanchal.dev'),
  title: 'Yash Panchal — Full Stack Developer',
  description:
    'Results-driven Full Stack Developer with 2.5+ years of experience in Node.js, React Native, Express.js, MongoDB. Specialized in Microservices, RESTful APIs, and Mobile Development.',
  keywords: [
    'Yash Panchal',
    'Full Stack Developer',
    'React Native',
    'Node.js',
    'Mobile App Developer',
    'Backend Engineer',
    'Dungarpur',
    'Rajasthan',
  ],
  authors: [{ name: 'Yash Panchal' }],
  creator: 'Yash Panchal',
  openGraph: {
    type: 'website',
    title: 'Yash Panchal — Full Stack Developer',
    description:
      'Results-driven Full Stack Developer with 2.5+ years of experience in Node.js, React Native, and Mobile Development.',
    siteName: 'Yash Panchal Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Yash Panchal — Full Stack Developer',
    description:
      'Full Stack Developer specializing in Node.js, React Native, and Microservices Architecture.',
    creator: '@yash10110',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className={inter.className}>{children}</body>
    </html>
  );
}
