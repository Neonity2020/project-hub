'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { FolderOpen, Github, Youtube, Mail } from 'lucide-react';

export default function Footer() {
  const [currentYear, setCurrentYear] = useState<number>(2024);

  useEffect(() => {
    // 只在客户端挂载后获取当前年份
    setCurrentYear(new Date().getFullYear());
  }, []);

  const footerLinks = {
    product: [
      { href: '/projects', label: 'Projects' },
      { href: '/', label: 'Features' },
      { href: '/', label: 'Pricing' },
    ],
    resources: [
      { href: '/', label: 'Documentation' },
      { href: '/', label: 'Tutorials' },
      { href: '/', label: 'Blog' },
    ],
    company: [
      { href: '/', label: 'About' },
      { href: '/', label: 'Contact' },
      { href: '/', label: 'Privacy' },
    ],
  };

  const socialLinks = [
    { href: 'https://github.com', icon: Github, label: 'GitHub' },
    { href: 'https://youtube.com', icon: Youtube, label: 'YouTube' },
    { href: 'mailto:contact@example.com', icon: Mail, label: 'Email' },
  ];

  return (
    <footer className="bg-white border-t border-slate-200 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center space-x-2 mb-4 group">
              <div className="bg-linear-to-br from-indigo-600 to-blue-500 p-2 rounded-lg group-hover:shadow-md transition-shadow">
                <FolderOpen className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-bold text-zinc-800">Project Hub</span>
            </Link>
            <p className="text-sm text-slate-600 mb-4">
              Streamline your development workflow by organizing GitHub repositories, 
              Supabase accounts, and YouTube tutorials in a unified platform.
            </p>
            {/* Social Links */}
            <div className="flex space-x-4">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg text-slate-600 hover:text-indigo-600 hover:bg-indigo-50 transition-colors"
                    aria-label={social.label}
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Product Links */}
          <div>
            <h3 className="text-sm font-semibold text-zinc-800 mb-4">Product</h3>
            <ul className="space-y-2">
              {footerLinks.product.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-600 hover:text-indigo-600 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources Links */}
          <div>
            <h3 className="text-sm font-semibold text-zinc-800 mb-4">Resources</h3>
            <ul className="space-y-2">
              {footerLinks.resources.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-600 hover:text-indigo-600 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="text-sm font-semibold text-zinc-800 mb-4">Company</h3>
            <ul className="space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-600 hover:text-indigo-600 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-200">
          <div className="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
            <p className="text-sm text-slate-600">
              © {currentYear} Project Hub. All rights reserved.
            </p>
            <div className="flex space-x-6">
              <Link
                href="/"
                className="text-sm text-slate-600 hover:text-indigo-600 transition-colors"
              >
                Terms
              </Link>
              <Link
                href="/"
                className="text-sm text-slate-600 hover:text-indigo-600 transition-colors"
              >
                Privacy
              </Link>
              <Link
                href="/"
                className="text-sm text-slate-600 hover:text-indigo-600 transition-colors"
              >
                Cookies
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}