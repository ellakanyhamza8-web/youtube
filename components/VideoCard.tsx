
import React from 'react';
import { Video } from '../types';

interface VideoCardProps {
  video: Video;
  onClick: (video: Video) => void;
}

const VideoCard: React.FC<VideoCardProps> = ({ video, onClick }) => {
  return (
    <div 
      className="flex flex-col gap-2 cursor-pointer group"
      onClick={() => onClick(video)}
    >
      <div className="relative aspect-video rounded-xl overflow-hidden bg-zinc-800 shadow-lg">
        <img 
          src={video.thumbnail} 
          alt={video.title} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
          loading="lazy"
        />
        <div className="absolute bottom-2 left-2 bg-black/80 text-white text-[10px] font-bold px-1.5 py-0.5 rounded">
          {video.duration}
        </div>
      </div>
      
      <div className="flex gap-3 px-1">
        <div className="mt-1 flex-shrink-0">
          <img 
            src={video.channelAvatar} 
            alt={video.channelName} 
            className="w-9 h-9 rounded-full object-cover border border-zinc-800"
          />
        </div>
        <div className="flex flex-col overflow-hidden">
          <h3 className="text-sm font-bold line-clamp-2 leading-tight mb-1 group-hover:text-blue-400 transition-colors">
            {video.title}
          </h3>
          <div className="text-xs text-zinc-400 space-y-0.5">
            <p className="hover:text-white flex items-center gap-1 truncate">
              {video.channelName}
              <svg className="w-3 h-3 text-zinc-500" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
            </p>
            <p className="truncate">{video.views} مشاهدة • {video.postedAt}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoCard;
