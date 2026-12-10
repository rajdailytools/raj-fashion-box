import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Header } from './Header';
import { Footer } from './Footer';

export function Layout({ children }: { children: React.ReactNode }) {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F2] dark:bg-[#17111A] text-[#29202A] dark:text-[#FAF7F2]">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
