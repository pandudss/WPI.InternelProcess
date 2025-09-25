import React from 'react';
import { Button } from './ui/button';
import { Palette, Monitor } from 'lucide-react';

interface ThemeToggleProps {
  currentTheme: string;
  onThemeChange: (theme: string) => void;
}

export default function ThemeToggle({ currentTheme, onThemeChange }: ThemeToggleProps) {
  const toggleTheme = () => {
    const newTheme = currentTheme === 'default' ? 'blue' : 'default';
    onThemeChange(newTheme);
  };

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={toggleTheme}
      className="flex items-center space-x-2"
    >
      {currentTheme === 'blue' ? (
        <>
          <Monitor className="h-4 w-4" />
          <span className="hidden md:inline">Default</span>
        </>
      ) : (
        <>
          <Palette className="h-4 w-4" />
          <span className="hidden md:inline">Blue Theme</span>
        </>
      )}
    </Button>
  );
}