import React from 'react';
import { Twitter, Github, Linkedin } from 'lucide-react';
import { haptics } from '../utils/haptics';

export function Footer() {
  const handleLinkHover = () => {
    haptics.lightImpact();
  };

  const handleLinkClick = () => {
    haptics.selection();
  };

  return (
    <footer className="py-12 px-6 border-t border-[var(--card-border)] bg-[var(--bg-color)]">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex flex-col items-center md:items-start gap-2">
          <span className="text-xl font-semibold tracking-tight">Vision</span>
          <p className="text-sm text-[var(--apple-gray)]">
            &copy; {new Date().getFullYear()} Vision Inc. All rights reserved.
          </p>
        </div>

        <div className="flex gap-6">
          {[
            { icon: <Twitter size={20} />, label: 'Twitter' },
            { icon: <Github size={20} />, label: 'GitHub' },
            { icon: <Linkedin size={20} />, label: 'LinkedIn' }
          ].map((social, index) => (
            <a
              key={index}
              href="#"
              aria-label={social.label}
              className="text-[var(--apple-gray)] hover:text-[var(--text-color)] transition-colors p-2 -m-2 apple-btn"
              onMouseEnter={handleLinkHover}
              onClick={handleLinkClick}
            >
              {social.icon}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
