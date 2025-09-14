import React from 'react';
import Image from 'next/image';
import { Linkedin, Twitter, Youtube, Facebook, Instagram } from 'lucide-react';

const socialLinks = [
  { name: "LinkedIn", icon: Linkedin, href: '#' },
  { name: "Twitter", icon: Twitter, href: '#' },
  { name: "YouTube", icon: Youtube, href: '#' },
  { name: "Facebook", icon: Facebook, href: '#' },
  { name: "Instagram", icon: Instagram, href: '#' },
];


const Footer: React.FC = () => {
  return (
    <footer className="relative text-white py-20 sm:py-24">
      <div className="absolute inset-0 bg-black opacity-60 z-10"></div>
      <Image
        src="https://firebasestorage.googleapis.com/v0/b/pure-4c84b.firebasestorage.app/o/Footer%2Ffile_000000000aec61fbacd9263f726fb09f.png?alt=media&token=34b1d3ca-da22-4ed2-97db-1ed9eff4ad8f"
        alt="A serene outdoor setting, representing a place for trust and connection."
        data-ai-hint="trust connection"
        fill
        className="object-cover"
      />
      <div className="relative z-20 container mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold font-serif text-white">We move at the pace of trust</h2>
        <h3 className="mt-4 text-2xl md:text-3xl font-serif text-gray-300">Let’s create this together</h3>
        
        <div className="mt-16 flex justify-center space-x-6">
            {socialLinks.map((link) => (
                <a key={link.name} href={link.href} aria-label={link.name} target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-primary transition-colors">
                <link.icon className="w-6 h-6" />
                </a>
            ))}
        </div>

        <div className="mt-24 text-sm text-gray-400 font-light">
          &copy; {new Date().getFullYear()} The Pure Project. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
