import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Header from './components/Header';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Rifa Beneficente',
  description: 'Participe da nossa rifa e ajude uma causa nobre!',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body className={`${inter.className} bg-light-bg`}>
        <div className="min-h-screen flex flex-col">
          <Header />
          <main className="flex-grow container mx-auto px-4 py-8 md:py-12">
            {children}
          </main>
          <footer className="text-center py-6 text-gray-500 text-sm bg-white border-t">
            <p>Plataforma de Rifa Beneficente. Operando sob autorização legal.</p>
          </footer>
        </div>
      </body>
    </html>
  );
}
