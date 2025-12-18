
import React from 'react';
import { Video, User, Channel } from '../types';

interface VideoPlayerProps {
  video: Video;
  onBack: () => void;
  recommended: Video[];
  onSelectVideo: (video: Video) => void;
  user: User | null;
  onSubscribe: (channel: Channel) => void;
}

const VideoPlayer: React.FC<VideoPlayerProps> = ({ video, onBack, recommended, onSelectVideo, user, onSubscribe }) => {
  const isSubscribed = user?.subscriptions.some(s => s.name === video.channelName);

  const handleSubscribe = () => {
    onSubscribe({
      id: video.channelName.toLowerCase().replace(/\s/g, '-'),
      name: video.channelName,
      avatar: video.channelAvatar
    });
  };

  return (
    <div className="min-h-screen bg-[#0f0f0f] pt-14 lg:pt-16 pb-10 px-4 md:px-8 xl:px-20 animate-in fade-in duration-300">
      <div className="flex flex-col lg:flex-row gap-6">
        
        {/* Main Content */}
        <div className="flex-1">
          <button 
            onClick={onBack}
            className="mb-4 flex items-center gap-2 text-zinc-400 hover:text-white lg:hidden"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            <span>الرجوع</span>
          </button>

          {/* Real YouTube Embed */}
          <div className="aspect-video w-full rounded-2xl overflow-hidden bg-black shadow-2xl border border-zinc-800 relative">
            <iframe
              className="absolute inset-0 w-full h-full"
              src={`https://www.youtube.com/embed/${video.videoId}?autoplay=1&rel=0&modestbranding=1`}
              title={video.title}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            ></iframe>
          </div>

          <div className="mt-4 space-y-4">
            <div className="flex justify-between items-start gap-4">
              <h1 className="text-xl font-bold leading-tight">{video.title}</h1>
              <a 
                href={`https://www.youtube.com/watch?v=${video.videoId}`} 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex-shrink-0 bg-zinc-800 hover:bg-zinc-700 p-2 rounded-full text-zinc-400 hover:text-white transition-colors"
                title="فتح في يوتيوب"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            </div>
            
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <img src={video.channelAvatar} className="w-10 h-10 rounded-full bg-zinc-800" alt="avatar" />
                <div>
                  <h3 className="font-bold text-sm">{video.channelName}</h3>
                  <p className="text-xs text-zinc-400">قناة موثقة</p>
                </div>
                <button 
                  onClick={handleSubscribe}
                  className={`mr-6 px-4 py-2 rounded-full text-sm font-bold transition-colors ${
                    isSubscribed 
                    ? 'bg-zinc-800 text-zinc-400 hover:bg-zinc-700' 
                    : 'bg-white text-black hover:bg-zinc-200'
                  }`}
                >
                  {isSubscribed ? 'تم الاشتراك' : 'اشتراك'}
                </button>
              </div>

              <div className="flex items-center bg-zinc-800 rounded-full">
                <button className="flex items-center gap-2 px-4 py-2 hover:bg-zinc-700 border-l border-zinc-700">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10h4.704a2 2 0 011.94 2.315l-.783 4.569A2 2 0 0117.922 19H5a2 2 0 01-2-2v-9a2 2 0 012-2h2.662a2 2 0 001.789-1.106l.83-1.66A2 2 0 0112.069 2H13a2 2 0 012 2v4a2 2 0 01-2 2h-1" />
                  </svg>
                  <span className="text-xs sm:text-sm">أعجبني</span>
                </button>
                <button className="px-4 py-2 hover:bg-zinc-700">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14H5.296a2 2 0 01-1.94-2.315l.783-4.569A2 2 0 016.078 5H19a2 2 0 012 2v9a2 2 0 01-2 2h-2.662a2 2 0 00-1.789 1.106l-.83 1.66A2 2 0 0111.931 22H11a2 2 0 01-2-2v-4a2 2 0 012-2h1" />
                  </svg>
                </button>
              </div>
            </div>

            <div className="bg-zinc-800 rounded-xl p-4 text-sm">
              <div className="flex gap-2 font-bold mb-2">
                <span>{video.views} مشاهدة</span>
                <span>•</span>
                <span>{video.postedAt}</span>
              </div>
              <p className="whitespace-pre-line text-zinc-300 leading-relaxed">
                {video.description || "لا يوجد وصف متاح لهذا الفيديو."}
              </p>
            </div>
          </div>
        </div>

        {/* Sidebar Recommended */}
        <div className="w-full lg:w-[350px] xl:w-[400px] flex flex-col gap-3">
          <h2 className="text-lg font-bold mb-1 px-1">فيديوهات مقترحة</h2>
          {recommended.map((v) => (
            <div 
              key={v.videoId} 
              className="flex gap-2 cursor-pointer group"
              onClick={() => onSelectVideo(v)}
            >
              <div className="relative w-40 h-24 flex-shrink-0 rounded-lg overflow-hidden bg-zinc-800 shadow">
                <img src={v.thumbnail} className="w-full h-full object-cover" alt="thumb" />
                <span className="absolute bottom-1 right-1 bg-black/80 text-[10px] px-1 rounded text-white font-bold">{v.duration}</span>
              </div>
              <div className="flex flex-col gap-1 overflow-hidden">
                <h4 className="text-sm font-bold line-clamp-2 leading-tight group-hover:text-blue-400 transition-colors">{v.title}</h4>
                <p className="text-[11px] text-zinc-400 mt-1">{v.channelName}</p>
                <p className="text-[11px] text-zinc-500">{v.views} • {v.postedAt}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default VideoPlayer;
