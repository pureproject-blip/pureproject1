
'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetHeader } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';

const navLinks = [
  { href: '/about', label: 'About' },
  { href: '/network', label: 'Network' },
  { href: '/institute', label: 'Institute' },
  { href: '/methodology', label: 'Methodology' },
  { href: '/membership', label: 'Membership' },
];

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const headerClasses = cn(
    "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
    isScrolled ? "bg-background/80 backdrop-blur-sm shadow-sm" : "bg-transparent"
  );
  
  const linkColor = isScrolled ? 'text-foreground' : 'text-white';
  const logoInvertClass = isScrolled ? '' : 'invert';

  return (
    <header className={headerClasses}>
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <Link href="/" className="z-10">
           <Image
              src="https://firebasestorage.googleapis.com/v0/b/pure-4c84b.firebasestorage.app/o/Logos%2Fimageonline-co-invertedimage.jpg?alt=media&token=928facb1-4d98-4c21-a56c-d56e78294f73"
              alt="The Pure Project Logo"
              width={120}
              height={40}
              className={cn("object-contain transition-all duration-300", logoInvertClass)}
              priority
            />
        </Link>
        
        <nav className="hidden md:flex space-x-8 items-center">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className={cn(
              "text-sm font-medium transition-colors hover:text-primary",
              pathname === link.href ? "text-primary" : linkColor
            )}>
                {link.label}
            </Link>
          ))}
        </nav>

        <div className="md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className={linkColor}>
                <Menu />
                <span className="sr-only">Toggle Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent>
              <SheetHeader>
                <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
              </SheetHeader>
               <nav className="flex flex-col space-y-6 pt-8">
                {navLinks.map((link) => (
                  <Link key={link.href} href={link.href} className={cn(
                    "text-xl font-medium text-foreground transition-colors hover:text-primary",
                     pathname === link.href ? "text-primary" : "text-foreground"
                  )}>
                      {link.label}
                  </Link>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
};

export default Header;
