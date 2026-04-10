'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, LineChart, PlusCircle, Activity, User } from 'lucide-react';
import { cn } from '@/lib/utils';

export function BottomNav() {
  const pathname = usePathname();

  const navItems = [
    { href: '/', icon: Home, label: 'Home' },
    { href: '/market', icon: LineChart, label: 'Market' },
    { href: '/create', icon: PlusCircle, label: 'Create', isCenter: true },
    { href: '/pulse', icon: Activity, label: 'Pulse' },
    { href: '/profile', icon: User, label: 'Profile' },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 border-t bg-background/80 backdrop-blur-md z-50 pb-4">
      <div className="flex justify-around items-center h-16 max-w-md mx-auto px-4">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;

          if (item.isCenter) {
            return (
              <Link key={item.href} href={item.href} className="relative -top-5">
                <div className="bg-primary text-primary-foreground rounded-full p-3 shadow-lg hover:scale-105 transition-transform">
                  <Icon size={28} />
                </div>
              </Link>
            );
          }

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex flex-col items-center justify-center w-16 h-full text-muted-foreground hover:text-foreground transition-colors",
                isActive && "text-primary font-medium"
              )}
            >
              <Icon size={20} className={cn("mb-1", isActive && "stroke-[2.5px]")} />
              <span className="text-[10px]">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
