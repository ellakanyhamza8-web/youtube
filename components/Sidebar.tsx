
import React from 'react';
import { User, Category } from '../types';

interface SidebarProps {
  user: User | null;
  onSelectCategory: (cat: string) => void;
  activeCategory: string;
}

const Sidebar: React.FC<SidebarProps> = ({ user, onSelectCategory, activeCategory }) => {
  const primaryLinks = [
    { name: 'الصفحة الرئيسية', cat: Category.ALL, icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6' },
    { name: 'Shorts', cat: 'Shorts', icon: 'M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z M21 12a9 9 0 11-18 0 9 9 0 0118 0z' },
    { name: 'الاشتراكات', cat: 'Subs', icon: 'M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10' },
  ];

  return (
    <aside className="fixed right-0 top-14 w-60 h-[calc(100vh-56px)] bg-[#0f0f0f] hidden lg:block overflow-y-auto px-2 pb-10 scrollbar-hide border-l border-zinc-800">
      <div className="py-2 border-b border-zinc-800">
        {primaryLinks.map((link) => (
          <button 
            key={link.name} 
            onClick={() => onSelectCategory(link.cat)}
            className={`flex items-center gap-5 w-full p-2.5 rounded-xl hover:bg-zinc-800 text-sm transition-colors ${activeCategory === link.cat ? 'bg-zinc-800 font-bold' : ''}`}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={link.icon} />
            </svg>
            <span>{link.name}</span>
          </button>
        ))}
      </div>

      {user && (
        <>
          <div className="py-2 border-b border-zinc-800">
            <h3 className="px-3 py-2 text-base font-bold flex items-center gap-2">
              الاشتراكات
              {user.subscriptions.length > 0 && <span className="bg-red-600 text-[10px] px-1.5 rounded-full">{user.subscriptions.length}</span>}
            </h3>
            {user.subscriptions.length > 0 ? (
              user.subscriptions.map((sub) => (
                <button key={sub.id} className="flex items-center gap-4 w-full p-2 rounded-xl hover:bg-zinc-800 text-sm">
                  <img src={sub.avatar} className="w-6 h-6 rounded-full object-cover" alt={sub.name} />
                  <span className="truncate">{sub.name}</span>
                </button>
              ))
            ) : (
              <p className="px-3 py-2 text-xs text-zinc-500">لا توجد اشتراكات بعد</p>
            )}
          </div>

          <div className="py-2 border-b border-zinc-800">
            <h3 className="px-3 py-2 text-base font-bold">السجل</h3>
            {user.history.length > 0 ? (
              user.history.slice(0, 5).map((vid) => (
                <button key={vid.id + Math.random()} className="flex items-start gap-3 w-full p-2 rounded-xl hover:bg-zinc-800 text-sm text-right group">
                  <div className="w-16 h-10 flex-shrink-0 bg-zinc-800 rounded overflow-hidden">
                    <img src={vid.thumbnail} className="w-full h-full object-cover opacity-80" alt="history" />
                  </div>
                  <span className="truncate line-clamp-2 text-xs group-hover:text-blue-400">{vid.title}</span>
                </button>
              ))
            ) : (
              <p className="px-3 py-2 text-xs text-zinc-500">السجل فارغ</p>
            )}
          </div>
        </>
      )}

      <div className="py-4 px-3 text-[11px] text-zinc-500 font-medium space-y-2">
        <div className="flex flex-wrap gap-x-2">
          <span>حول</span><span>الصحافة</span><span>حقوق الطبع والنشر</span><span>اتصل بنا</span>
        </div>
        <div className="flex flex-wrap gap-x-2">
          <span>سياسة الخصوصية</span><span>الأمان</span><span>كيفية عمل GeminiTube</span>
        </div>
        <p className="pt-2">© 2024 Google LLC</p>
      </div>
    </aside>
  );
};

export default Sidebar;
