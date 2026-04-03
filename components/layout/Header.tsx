'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { User, Users, Briefcase, Home, Tag, BookOpen, LayoutDashboard } from 'lucide-react';

const navLinks = [
  { href: '/moi', label: 'Moi', icon: User, color: 'text-yoou-rose' },
  { href: '/relations', label: 'Relations', icon: Users, color: 'text-mandarine' },
  { href: '/avenir', label: 'Mon avenir', icon: Briefcase, color: 'text-coral' },
  { href: '/logement', label: 'Logement', icon: Home, color: 'text-soleil' },
  { href: '/bons-plans', label: 'Bons plans', icon: Tag, color: 'text-mandarine' },
  { href: '/kit-adulte', label: 'Kit adulte', icon: BookOpen, color: 'text-coral' },
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard, color: 'text-nuit' },
];

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-nuit/10">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center shrink-0">
          <span className="font-bold text-2xl">
            <span className="text-yoou-rose">y</span>
            <span className="text-mandarine">oou</span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map(({ href, label, icon: Icon, color }) => {
            const isActive = pathname === href || pathname.startsWith(href + '/');
            return (
              <Link
                key={href}
                href={href}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-semibold transition-all ${
                  isActive
                    ? `bg-nuit/5 ${color}`
                    : 'text-nuit/60 hover:text-nuit hover:bg-nuit/5'
                }`}
              >
                <Icon size={16} strokeWidth={1.5} />
                {label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
