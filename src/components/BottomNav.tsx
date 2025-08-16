'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Wallet, BarChart, User } from 'lucide-react';

const navItems = [
  { href: '/', icon: Home, label: 'Home' },
  { href: '/data', icon: Wallet, label: 'Data' },
  { href: '/check', icon: BarChart, label: 'Check' },
  { href: '/profile', icon: User, label: 'Profile' },
];

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <footer className="absolute bottom-0 left-0 w-full bg-white/80 backdrop-blur-sm rounded-b-3xl p-2 z-10">
      <div className="flex justify-around items-center h-20 bg-white rounded-full shadow-inner">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link href={item.href} key={item.label}>
              <button className={`p-4 rounded-full ${isActive ? 'bg-purple-100 text-purple-600' : 'text-gray-400'}`}>
                <item.icon size={28} />
              </button>
            </Link>
          );
        })}
      </div>
    </footer>
  );
}
