'use client'

import { useEffect, useState } from 'react'

export default function ThemeToggle() {
  const [theme, setTheme] = useState<'light' | 'dark' | null>(null);

  useEffect(() => {
    setTheme(document.documentElement.classList.contains('dark') ? 'dark' : 'light');
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem('aura-theme', newTheme);
    document.documentElement.classList.remove('light', 'dark');
    document.documentElement.classList.add(newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
  };

  if (!theme) {
    return <div className="w-[60px] h-[34px] rounded-full bg-gray-200 dark:bg-slate-700 animate-pulse" />;
  }

  return (
    <label className="relative inline-block w-[60px] h-[34px] cursor-pointer">
      <input
        type="checkbox"
        checked={theme === 'dark'}
        onChange={toggleTheme}
        className="opacity-0 w-0 h-0"
        aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
      />
      <div className={`absolute top-0 left-0 right-0 bottom-0 rounded-[34px] transition-all duration-400 overflow-hidden ${theme === 'dark' ? 'bg-black' : 'bg-blue-500'}`}>
        <div className={`absolute h-[26px] w-[26px] left-1 bottom-1 rounded-full transition-all duration-400 ${theme === 'dark' ? 'translate-x-[26px] bg-white' : 'translate-x-0 bg-yellow-400'}`} style={{ animation: theme === 'dark' ? 'rotate-center 0.6s ease-in-out both' : 'none' }}>
          {/* Moon dots */}
          <svg className={`absolute left-[10px] top-[3px] w-[6px] h-[6px] fill-gray-400 transition-opacity duration-400 ${theme === 'dark' ? 'opacity-100' : 'opacity-0'}`} viewBox="0 0 100 100">
            <circle cx={50} cy={50} r={50} />
          </svg>
          <svg className={`absolute left-[2px] top-[10px] w-[10px] h-[10px] fill-gray-400 transition-opacity duration-400 ${theme === 'dark' ? 'opacity-100' : 'opacity-0'}`} viewBox="0 0 100 100">
            <circle cx={50} cy={50} r={50} />
          </svg>
          <svg className={`absolute left-[16px] top-[18px] w-[3px] h-[3px] fill-gray-400 transition-opacity duration-400 ${theme === 'dark' ? 'opacity-100' : 'opacity-0'}`} viewBox="0 0 100 100">
            <circle cx={50} cy={50} r={50} />
          </svg>
          {/* Light rays */}
          <svg className={`absolute -left-2 -top-2 w-[43px] h-[43px] -z-10 fill-white opacity-10`} viewBox="0 0 100 100">
            <circle cx={50} cy={50} r={50} />
          </svg>
        </div>
        {/* Stars */}
        <div className={`transition-all duration-400 ${theme === 'dark' ? 'translate-y-0 opacity-100' : '-translate-y-8 opacity-0'}`}>
          <svg className="absolute w-5 top-[2px] left-[3px] fill-white" viewBox="0 0 20 20" style={{ animation: 'star-twinkle 2s infinite 0.3s' }}>
            <path d="M 0 10 C 10 10,10 10 ,0 10 C 10 10 , 10 10 , 10 20 C 10 10 , 10 10 , 20 10 C 10 10 , 10 10 , 10 0 C 10 10,10 10 ,0 10 Z" />
          </svg>
          <svg className="absolute w-[6px] top-4 left-[3px] fill-white" viewBox="0 0 20 20" style={{ animation: 'star-twinkle 2s infinite' }}>
            <path d="M 0 10 C 10 10,10 10 ,0 10 C 10 10 , 10 10 , 10 20 C 10 10 , 10 10 , 20 10 C 10 10 , 10 10 , 10 0 C 10 10,10 10 ,0 10 Z" />
          </svg>
          <svg className="absolute w-3 top-5 left-[10px] fill-white" viewBox="0 0 20 20" style={{ animation: 'star-twinkle 2s infinite 0.6s' }}>
            <path d="M 0 10 C 10 10,10 10 ,0 10 C 10 10 , 10 10 , 10 20 C 10 10 , 10 10 , 20 10 C 10 10 , 10 10 , 10 0 C 10 10,10 10 ,0 10 Z" />
          </svg>
          <svg className="absolute w-[18px] top-0 left-[18px] fill-white" viewBox="0 0 20 20" style={{ animation: 'star-twinkle 2s infinite 1.3s' }}>
            <path d="M 0 10 C 10 10,10 10 ,0 10 C 10 10 , 10 10 , 10 20 C 10 10 , 10 10 , 20 10 C 10 10 , 10 10 , 10 0 C 10 10,10 10 ,0 10 Z" />
          </svg>
        </div>
      </div>
      <style jsx>{`
        @keyframes rotate-center {
          0% { transform: translateX(26px) rotate(0); }
          100% { transform: translateX(26px) rotate(360deg); }
        }
        @keyframes star-twinkle {
          0% { transform: scale(1); }
          40% { transform: scale(1.2); }
          80% { transform: scale(0.8); }
          100% { transform: scale(1); }
        }
      `}</style>
    </label>
  )
}
