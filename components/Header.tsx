import React from 'react';
import { ChefHatIcon } from './Icons';

export const Header: React.FC = () => (
  <header className="bg-white shadow-sm sticky top-0 z-10">
    <div className="container mx-auto px-4 py-4 flex items-center gap-3">
      <ChefHatIcon className="w-8 h-8 text-amber-500" />
      <h1 className="text-2xl font-bold text-gray-800 tracking-tight">RecipeLens</h1>
    </div>
  </header>
);

export const Footer: React.FC = () => (
  <footer className="bg-white border-t">
    <div className="container mx-auto px-4 py-4 text-center text-sm text-gray-500">
      <p>&copy; {new Date().getFullYear()} RecipeLens. Turn pictures into plates.</p>
    </div>
  </footer>
);
