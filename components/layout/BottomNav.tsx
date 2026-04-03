'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { User, Briefcase, LayoutDashboard, BookOpen, Settings } from 'lucide-react';

const tabs = [
  { href: '/moi', label: 'Moi', icon: User },
  { href: '/avenir', label: 'Mon avenir', icon: Briefcase },
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/kit-adulte', label: 'Kit adulte', icon: BookOpen },
  { href: '/profil', label: 'Profil', icon: Settings },
];

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-t border-nuit/10 md:hidden">
      <div className="flex items-stretch h-16">
        {tabs.map(({ href, label, icon: Icon }) => {
          const isActive = pathname === href || pathname.startsWith(href + '/');
          return (
            <Link
              key={href}
              href={href}
              className={`flex-1 flex flex-col items-center justify-center gap-1 text-xs font-semibold transition-colors ${
                isActive ? 'text-coral' : 'text-nuit/50 hover:text-nuit'
              }`}
            >
              <Icon size={20} strokeWidth={1.5} />
              <span className="text-[10px]">{label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
