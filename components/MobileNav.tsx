'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navItems = [
  { href: '/', label: 'Accueil', emoji: '🏠' },
  { href: '/profil', label: 'Profil', emoji: '👤' },
  { href: '/cv', label: 'CV', emoji: '📄' },
];

export default function MobileNav() {
  const pathname = usePathname();

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-t border-nuit/10">
      <div className="flex items-stretch">
        {navItems.map(({ href, label, emoji }) => {
          const isActive = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className={`flex-1 flex flex-col items-center justify-center py-3 gap-1 transition-colors ${
                isActive ? 'text-coral' : 'text-nuit/50'
              }`}
            >
              <span className="text-xl">{emoji}</span>
              <span className={`text-xs font-semibold ${isActive ? 'text-coral' : 'text-nuit/50'}`}>
                {label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
