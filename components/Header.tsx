
import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="bg-white/80 backdrop-blur-md border-b border-sky-100 sticky top-0 z-30 px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-sky-500 rounded-lg flex items-center justify-center">
            <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M10.5 15.25L9 13.75L12 10.75L15 13.75L13.5 15.25L12 13.75L10.5 15.25Z" />
              <path fillRule="evenodd" d="M12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2ZM4 12C4 7.58172 7.58172 4 12 4C16.4183 4 20 7.58172 20 12C20 16.4183 16.4183 20 12 20C7.58172 20 4 16.4183 4 12Z" />
            </svg>
          </div>
          <span className="text-2xl font-black text-sky-900 tracking-tight">ToonGen <span className="text-sky-500">AI</span></span>
        </div>
        <div className="hidden md:flex items-center gap-6">
          <span className="text-sky-600 text-sm font-medium bg-sky-50 px-3 py-1 rounded-full border border-sky-100">Powered by Gemini Veo</span>
        </div>
      </div>
    </header>
  );
};
