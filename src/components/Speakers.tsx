import React from 'react';
import { useTranslation } from 'react-i18next';
import { Speaker } from '../types';
import SpeakerCard from './SpeakerCard';

interface SpeakersProps {
  speakers: Speaker[];
}

const Speakers: React.FC<SpeakersProps> = ({ speakers }) => {
  const { t } = useTranslation();
  return (
    <section id="speakers" className="py-20 bg-slate-900">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center text-white mb-12">{t('ourSpeakers')}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {speakers.map(speaker => (
            <SpeakerCard key={speaker.id} speaker={speaker} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Speakers;