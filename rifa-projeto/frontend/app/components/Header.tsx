'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Header() {
  const pathname = usePathname();
  const linkStyle = "px-4 py-2 rounded-md text-sm font-medium transition-colors";
  const activeLinkStyle = "bg-primary text-white";
  const inactiveLinkStyle = "text-light-text hover:bg-gray-200 hover:text-dark-text";

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <nav className="container mx-auto px-4 py-3 flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold text-primary">
          Rifa Beneficente
        </Link>
        <div className="flex items-center space-x-2">
          <Link href="/" className={`${linkStyle} ${pathname === '/' ? activeLinkStyle : inactiveLinkStyle}`}>
            Participar
          </Link>
          <Link href="/meus-bilhetes" className={`${linkStyle} ${pathname === '/meus-bilhetes' ? activeLinkStyle : inactiveLinkStyle}`}>
            Meus Bilhetes
          </Link>
        </div>
      </nav>
    </header>
  );
}
