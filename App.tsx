
import React, { useState, useEffect, useCallback } from 'react';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import VideoCard from './components/VideoCard';
import VideoPlayer from './components/VideoPlayer';
import LoginModal from './components/LoginModal';
import { fetchVideos } from './services/geminiService';
import { Video, Category, User, Channel } from './types';

const App: React.FC = () => {
  const [videos, setVideos] = useState<Video[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>(Category.ALL);
  const [searchQuery, setSearchQuery] = useState('trending');
  
  const [user, setUser] = useState<User | null>(null);
  const [showLoginModal, setShowLoginModal] = useState(false);

  useEffect(() => {
    const savedUser = localStorage.getItem('gtube_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  useEffect(() => {
    if (user) {
      localStorage.setItem('gtube_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('gtube_user');
    }
  }, [user]);

  const loadVideos = useCallback(async (query: string, category: string) => {
    setLoading(true);
    const data = await fetchVideos(query, category);
    setVideos(data);
    setLoading(false);
  }, []);

  useEffect(() => {
    loadVideos(searchQuery, activeCategory);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    loadVideos(query, activeCategory);
    setSelectedVideo(null);
  };

  const handleCategoryChange = (category: string) => {
    setActiveCategory(category);
    loadVideos(searchQuery, category);
    setSelectedVideo(null);
  };

  const handleRefresh = () => {
    loadVideos(searchQuery, activeCategory);
  };

  const handleVideoSelect = (video: Video) => {
    setSelectedVideo(video);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    if (user) {
      setUser(prev => {
        if (!prev) return null;
        const newHistory = [video, ...prev.history.filter(v => v.videoId !== video.videoId)].slice(0, 50);
        return { ...prev, history: newHistory };
      });
    }
  };

  const handleLogin = (name: string, email: string) => {
    const newUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      name,
      email,
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(name)}`,
      subscriptions: [],
      history: []
    };
    setUser(newUser);
    setShowLoginModal(false);
  };

  const handleLogout = () => {
    setUser(null);
  };

  const handleSubscribe = (channel: Channel) => {
    if (!user) {
      setShowLoginModal(true);
      return;
    }
    setUser(prev => {
      if (!prev) return null;
      const alreadySubscribed = prev.subscriptions.some(s => s.name === channel.name);
      if (alreadySubscribed) {
        return { ...prev, subscriptions: prev.subscriptions.filter(s => s.name !== channel.name) };
      } else {
        return { ...prev, subscriptions: [...prev.subscriptions, channel] };
      }
    });
  };

  return (
    <div className="min-h-screen bg-[#0f0f0f] text-white">
      <Navbar 
        onSearch={handleSearch} 
        onRefresh={handleRefresh} 
        isRefreshing={loading}
        user={user}
        onLoginClick={() => setShowLoginModal(true)}
        onLogout={handleLogout}
      />
      
      {!selectedVideo && (
        <Sidebar 
          user={user} 
          onSelectCategory={handleCategoryChange} 
          activeCategory={activeCategory} 
        />
      )}

      <main className={`transition-all duration-300 ${!selectedVideo ? 'lg:pr-60 pt-14' : ''}`}>
        {!selectedVideo ? (
          <div className="p-4 md:p-6">
            <div className="flex gap-3 overflow-x-auto pb-4 sticky top-14 bg-[#0f0f0f] z-40 scrollbar-hide py-3">
              {Object.values(Category).map((cat) => (
                <button
                  key={cat}
                  onClick={() => handleCategoryChange(cat)}
                  className={`px-3 py-1.5 rounded-lg text-sm font-semibold whitespace-nowrap transition-colors ${
                    activeCategory === cat 
                      ? 'bg-white text-black' 
                      : 'bg-zinc-800 hover:bg-zinc-700'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-4 gap-y-8 mt-4">
                {[...Array(12)].map((_, i) => (
                  <div key={i} className="animate-pulse space-y-3">
                    <div className="aspect-video bg-zinc-800 rounded-xl"></div>
                    <div className="flex gap-3">
                      <div className="w-10 h-10 bg-zinc-800 rounded-full"></div>
                      <div className="flex-1 space-y-2">
                        <div className="h-4 bg-zinc-800 rounded w-full"></div>
                        <div className="h-3 bg-zinc-800 rounded w-1/2"></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-4 gap-y-10 mt-4">
                {videos.map((video) => (
                  <VideoCard 
                    key={video.videoId} // Stable key
                    video={video} 
                    onClick={handleVideoSelect}
                  />
                ))}
              </div>
            )}
            
            {!loading && videos.length === 0 && (
              <div className="flex flex-col items-center justify-center py-20 text-zinc-400">
                <svg className="w-20 h-20 mb-4 opacity-20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                <p className="text-lg">لم يتم العثور على فيديوهات</p>
                <button 
                  onClick={() => loadVideos('trending', Category.ALL)}
                  className="mt-4 text-blue-500 hover:underline"
                >
                  العودة للرئيسية
                </button>
              </div>
            )}
          </div>
        ) : (
          <VideoPlayer 
            video={selectedVideo} 
            onBack={() => setSelectedVideo(null)}
            recommended={videos.filter(v => v.videoId !== selectedVideo.videoId)}
            onSelectVideo={handleVideoSelect}
            user={user}
            onSubscribe={handleSubscribe}
          />
        )}
      </main>

      {showLoginModal && (
        <LoginModal 
          onLogin={handleLogin} 
          onClose={() => setShowLoginModal(false)} 
        />
      )}
    </div>
  );
};

export default App;
