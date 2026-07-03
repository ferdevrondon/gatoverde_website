import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Gato Verde',
  description: 'Productos Naturales ',
  icons: {
    icon: '/logo.ico',
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='en' className={` h-full antialiased scroll-smooth`}>
      <body className='min-h-full flex flex-col'>{children}</body>
    </html>
  );
}
