import React from 'react';
import { Speaker } from '../types';

interface SpeakerCardProps {
  speaker: Speaker;
}

const SpeakerCard: React.FC<SpeakerCardProps> = ({ speaker }) => {
  return (
    <div className="bg-slate-800 rounded-lg text-center p-8 transform transition-all hover:-translate-y-2 hover:shadow-2xl hover:shadow-teal-500/10">
      <div className="relative inline-block mb-6">
        <img 
            className="w-40 h-40 rounded-full object-cover object-center mx-auto ring-4 ring-slate-700" 
            src={speaker.imageUrl} 
            alt={speaker.name} 
        />
        <div className="absolute inset-0 rounded-full ring-4 ring-teal-400 ring-offset-4 ring-offset-slate-800 animate-pulse-slow opacity-0 hover:opacity-100 transition-opacity"></div>
      </div>
      <h3 className="text-2xl font-bold text-white mb-2">{speaker.name}</h3>
      <p className="text-teal-400 font-semibold mb-4">{speaker.title}</p>
      <p className="text-gray-400 text-base">{speaker.bio}</p>
    </div>
  );
};

export default SpeakerCard;