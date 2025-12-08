import type { Metadata } from "next";
import "./globals.css";
import Link from 'next/link';

export const metadata: Metadata = {
  title: "Tasks App",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className="">
        <header className='fixed top-0 left-0 right-0 py-2 border-b text-center shadow-xl'>
          <Link href="/"> Task App</Link>
        </header>
        <main className='mt-24 flex justify-center'>{children}</main>
        <footer className='fixed bottom-0 left-0 right-0 py-2 border-t text-center bg-white shadow-inner'>
          <p>Projeto React with next</p>
          <p>2025</p>
        </footer>
      </body>
    </html>
  );
}
