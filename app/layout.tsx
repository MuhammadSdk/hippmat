import './globals.css';
import type { Metadata } from 'next';
import { Poppins } from 'next/font/google';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
});

export const metadata: Metadata = {
  title: 'HIPPMAT - Himpunan Pemuda Pelajar Tomalehu',
  description:
    'HIPPMAT adalah wadah pemuda dan pelajar Tomalehu untuk belajar, berorganisasi, dan berkontribusi bagi desa.',
  openGraph: {
    title: 'HIPPMAT - Himpunan Pemuda Pelajar Tomalehu',
    description:
      'HIPPMAT adalah wadah pemuda dan pelajar Tomalehu untuk belajar, berorganisasi, dan berkontribusi bagi desa.',
    images: [
      {
        url: 'https://lh3.googleusercontent.com/d/1exiB5zYFgUN3vyYjC',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'HIPPMAT - Himpunan Pemuda Pelajar Tomalehu',
    description:
      'HIPPMAT adalah wadah pemuda dan pelajar Tomalehu untuk belajar, berorganisasi, dan berkontribusi bagi desa.',
    images: [
      {
        url: 'https://lh3.googleusercontent.com/d/1exiB5zYFgUN3vyYjC',
      },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body className={poppins.className}>{children}</body>
    </html>
  );
}
