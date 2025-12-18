
import React, { useState } from 'react';
import { User } from '../types';

interface NavbarProps {
  onSearch: (query: string) => void;
  onRefresh: () => void;
  isRefreshing?: boolean;
  user: User | null;
  onLoginClick: () => void;
  onLogout: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onSearch, onRefresh, isRefreshing, user, onLoginClick, onLogout }) => {
  const [searchInput, setSearchInput] = useState('');
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(searchInput);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 h-14 bg-[#0f0f0f] flex items-center justify-between px-4 z-50 border-b border-zinc-800">
      <div className="flex items-center gap-4">
        <button className="p-2 hover:bg-zinc-800 rounded-full hidden md:block">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
        <div className="flex items-center gap-1 cursor-pointer" onClick={() => window.location.reload()}>
          <div className="bg-red-600 rounded-lg p-1">
            <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z" />
            </svg>
          </div>
          <span className="text-xl font-bold tracking-tighter hidden sm:inline">GeminiTube</span>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="flex-1 max-w-2xl mx-4 flex items-center">
        <div className="flex flex-1 items-center bg-zinc-900 border border-zinc-700 rounded-full px-4 py-1.5 focus-within:border-blue-500">
          <input
            type="text"
            placeholder="بحث"
            className="bg-transparent border-none outline-none flex-1 text-sm text-white px-2"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
          />
          <button type="submit" className="p-1 border-r border-zinc-700 pr-3 mr-2 hover:text-white text-zinc-400">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>
        </div>
      </form>

      <div className="flex items-center gap-1 sm:gap-3">
        <button 
          onClick={onRefresh}
          disabled={isRefreshing}
          className={`flex items-center gap-2 px-3 py-1.5 rounded-full bg-zinc-800 hover:bg-zinc-700 transition-all text-xs font-bold border border-zinc-700 ${isRefreshing ? 'opacity-50 cursor-not-allowed' : ''}`}
        >
          <svg className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
          <span className="hidden md:inline">{isRefreshing ? 'جاري التحديث...' : 'تحديث'}</span>
        </button>

        {user ? (
          <div className="relative">
            <button 
              onClick={() => setShowProfileMenu(!showProfileMenu)}
              className="w-8 h-8 rounded-full overflow-hidden hover:opacity-80 transition-opacity border-2 border-zinc-700"
            >
              <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
            </button>
            {showProfileMenu && (
              <div className="absolute left-0 top-10 w-64 bg-zinc-900 border border-zinc-800 rounded-xl shadow-2xl py-2 z-[60]">
                <div className="px-4 py-3 border-b border-zinc-800 flex items-center gap-3">
                  <img src={user.avatar} className="w-10 h-10 rounded-full" alt="profile" />
                  <div className="overflow-hidden">
                    <p className="font-bold text-sm truncate">{user.name}</p>
                    <p className="text-xs text-zinc-400 truncate">{user.email}</p>
                  </div>
                </div>
                <button 
                  onClick={() => { onLogout(); setShowProfileMenu(false); }}
                  className="w-full text-right px-4 py-2 hover:bg-zinc-800 text-sm flex items-center gap-3"
                >
                  <svg className="w-5 h-5 text-zinc-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                  </svg>
                  تسجيل الخروج
                </button>
              </div>
            )}
          </div>
        ) : (
          <button 
            onClick={onLoginClick}
            className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-zinc-700 text-blue-400 font-bold text-sm hover:bg-blue-400/10 transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
            تسجيل الدخول
          </button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
