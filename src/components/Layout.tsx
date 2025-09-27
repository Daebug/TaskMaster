import React, { useState, ReactNode } from 'react';
import Header from './Header';
import Sidebar from './Sidebar';
import Footer from './Footer';
import { Sheet, SheetContent } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { X } from 'lucide-react';

type LayoutProps = {
  children: ReactNode;
  darkMode: boolean;
  toggleDarkMode: () => void;
};

const Layout = ({ children, darkMode, toggleDarkMode }: LayoutProps) => {
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);

  return (
    <>
      <Header 
        darkMode={darkMode} 
        toggleDarkMode={toggleDarkMode} 
        isMobileNavOpen={isMobileNavOpen}
        setIsMobileNavOpen={setIsMobileNavOpen}
      />

      <div className="flex flex-1">
        {/* Sidebar - hidden on mobile */}
        <aside className="hidden lg:block w-64 border-r p-4 dark:bg-gray-800 dark:border-gray-700">
          <Sidebar />
        </aside>

        {/* Mobile sidebar */}
        <Sheet open={isMobileNavOpen} onOpenChange={setIsMobileNavOpen}>
          <SheetContent side="left" className="w-64 p-0 dark:bg-gray-800 dark:text-white">
            <div className="grid gap-2 p-4">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2 font-semibold text-lg">
                  <span className="h-5 w-5" />
                  <span>TaskMaster</span>
                </div>
                <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => setIsMobileNavOpen(false)}>
                  <X className="h-4 w-4" />
                </Button>
              </div>
              <Sidebar />
            </div>
          </SheetContent>
        </Sheet>

        {/* Main content area */}
        <main className="flex-1 container py-6">
          {children}
        </main>
      </div>

      <Footer />
    </>
  );
};

export default Layout;