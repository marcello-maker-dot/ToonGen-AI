
import React from 'react';
import { VideoGeneration } from '../types';

interface VideoCardProps {
  generation: VideoGeneration;
}

export const VideoCard: React.FC<VideoCardProps> = ({ generation }) => {
  return (
    <div className="bg-white rounded-3xl shadow-md border border-sky-100 overflow-hidden group hover:shadow-xl transition-all duration-300">
      <div className={`relative aspect-${generation.aspectRatio === '16:9' ? 'video' : 'square'} bg-sky-900 overflow-hidden`}>
        {generation.videoUrl ? (
          <video 
            src={generation.videoUrl} 
            controls 
            loop 
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center text-white/50 p-6 text-center">
             <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-white mb-4"></div>
             <p className="text-sm font-medium">Generating your masterpiece...</p>
          </div>
        )}
      </div>
      <div className="p-5">
        <p className="text-sky-900 font-medium line-clamp-2 mb-3 text-sm italic">
          "{generation.prompt}"
        </p>
        <div className="flex items-center justify-between">
          <div className="flex gap-2">
            <span className="text-[10px] uppercase font-bold tracking-wider bg-sky-50 text-sky-600 px-2 py-1 rounded">
              {generation.resolution}
            </span>
            <span className="text-[10px] uppercase font-bold tracking-wider bg-sky-50 text-sky-600 px-2 py-1 rounded">
              {generation.aspectRatio}
            </span>
          </div>
          <span className="text-[10px] text-sky-400 font-medium">
            {new Date(generation.timestamp).toLocaleTimeString()}
          </span>
        </div>
      </div>
    </div>
  );
};
