import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Speaker } from '../types';

interface SpeakerManagerProps {
    speakers: Speaker[];
    setSpeakers: React.Dispatch<React.SetStateAction<Speaker[]>>;
}

const SpeakerManager: React.FC<SpeakerManagerProps> = ({ speakers, setSpeakers }) => {
  const { t } = useTranslation();
  const [editingSpeaker, setEditingSpeaker] = useState<Speaker | null>(null);
  const [name, setName] = useState('');
  const [title, setTitle] = useState('');
  const [bio, setBio] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  
  const handleEdit = (speaker: Speaker) => {
      setEditingSpeaker(speaker);
      setName(speaker.name);
      setTitle(speaker.title);
      setBio(speaker.bio);
      setImageUrl(speaker.imageUrl);
  };
  
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setImageUrl(event.target?.result as string);
      };
      reader.readAsDataURL(e.target.files[0]);
    }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingSpeaker) {
      setSpeakers(speakers.map(s => s.id === editingSpeaker.id ? { ...s, name, title, bio, imageUrl } : s));
    } else {
        const newSpeaker: Speaker = {
            id: new Date().toISOString(),
            name, title, bio, imageUrl
        };
        setSpeakers([...speakers, newSpeaker]);
    }
    resetForm();
  };
  
  const handleDelete = (id: string) => {
    setSpeakers(speakers.filter(s => s.id !== id));
  };
  
  const resetForm = () => {
    setEditingSpeaker(null);
    setName('');
    setTitle('');
    setBio('');
    setImageUrl('');
  };

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-6">{t('manageSpeakers')}</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2">
            <h3 className="text-xl font-medium mb-4">{t('speakerList')}</h3>
            <div className="space-y-4">
                {speakers.map(speaker => (
                    <div key={speaker.id} className="bg-slate-700 p-4 rounded-lg flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                           <img src={speaker.imageUrl} alt={speaker.name} className="w-16 h-16 rounded-full object-cover ring-2 ring-slate-500 p-1"/>
                            <div>
                               <p className="font-bold">{speaker.name}</p>
                               <p className="text-sm text-gray-400">{speaker.title}</p>
                            </div>
                        </div>
                        <div className="space-x-2">
                            <button onClick={() => handleEdit(speaker)} className="bg-blue-600 text-white px-3 py-1 rounded text-sm hover:bg-blue-700">{t('edit')}</button>
                            <button onClick={() => handleDelete(speaker.id)} className="bg-red-600 text-white px-3 py-1 rounded text-sm hover:bg-red-700">{t('delete')}</button>
                        </div>
                    </div>
                ))}
            </div>
        </div>

        <div className="bg-slate-700 p-6 rounded-lg">
            <h3 className="text-xl font-medium mb-4">{editingSpeaker ? t('editSpeaker') : t('addSpeaker')}</h3>
            <form onSubmit={handleSave}>
                <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-300 mb-1">{t('fullName')}</label>
                    <input type="text" value={name} onChange={e => setName(e.target.value)} className="w-full bg-slate-800 border border-slate-600 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-teal-500" required/>
                </div>
                <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-300 mb-1">{t('title')}</label>
                    <input type="text" value={title} onChange={e => setTitle(e.target.value)} className="w-full bg-slate-800 border border-slate-600 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-teal-500" required/>
                </div>
                <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-300 mb-1">{t('bio')}</label>
                    <textarea value={bio} onChange={e => setBio(e.target.value)} className="w-full bg-slate-800 border border-slate-600 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-teal-500" required/>
                </div>
                 <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-300 mb-1">{t('image')}</label>
                    <input type="file" onChange={handleFileChange} accept="image/*" className="w-full text-sm text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-teal-50 file:text-teal-700 hover:file:bg-teal-100"/>
                    {imageUrl && <img src={imageUrl} alt="Preview" className="mt-4 w-24 h-24 rounded-full object-cover ring-2 ring-slate-500 p-1" />}
                </div>
                <div className="flex space-x-2">
                    <button type="submit" className="flex-1 bg-teal-500 text-white font-semibold py-2 px-4 rounded-md hover:bg-teal-600">{editingSpeaker ? t('saveChanges') : t('addSpeaker')}</button>
                    {editingSpeaker && <button type="button" onClick={resetForm} className="bg-gray-500 text-white font-semibold py-2 px-4 rounded-md hover:bg-gray-600">{t('cancel')}</button>}
                </div>
            </form>
        </div>
      </div>
    </div>
  );
};

export default SpeakerManager;
