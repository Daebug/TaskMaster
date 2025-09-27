import React from 'react';

const Footer = () => {
  return (
    <footer className="border-t py-4 text-center text-sm text-gray-500 dark:border-gray-700 dark:text-gray-400">
      <div className="container">
        <p>TaskMaster &copy; {new Date().getFullYear()} • Built with React, TypeScript, Tailwind & shadcn/ui</p>
        <div className="mt-2 text-xs flex justify-center gap-4">
          <button className="hover:text-gray-700 dark:hover:text-gray-300">Privacy</button>
          <button className="hover:text-gray-700 dark:hover:text-gray-300">Terms</button>
          <button className="hover:text-gray-700 dark:hover:text-gray-300">Help</button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;