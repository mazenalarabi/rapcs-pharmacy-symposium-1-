// Fix: Removed erroneous file marker from the start of the file.
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import AttendeesTable from './AttendeesTable';
import SpeakerManager from './SpeakerManager';
import SiteManager from './SiteManager';
import FormManager from './FormManager';
import { Speaker, Attendee, SiteContent, FormField } from '../types';

interface AdminPanelProps {
  attendees: Attendee[];
  setAttendees: React.Dispatch<React.SetStateAction<Attendee[]>>;
  speakers: Speaker[];
  setSpeakers: React.Dispatch<React.SetStateAction<Speaker[]>>;
  siteContent: SiteContent;
  setSiteContent: React.Dispatch<React.SetStateAction<SiteContent>>;
  formFields: FormField[];
  setFormFields: React.Dispatch<React.SetStateAction<FormField[]>>;
  headerImage: string;
  setHeaderImage: React.Dispatch<React.SetStateAction<string>>;
  onLogout: () => void;
  onSendReminder: () => Promise<void>;
}

type AdminTab = 'attendees' | 'speakers' | 'site' | 'forms';

const AdminPanel: React.FC<AdminPanelProps> = (props) => {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState<AdminTab>('attendees');

  const renderTabContent = () => {
    switch (activeTab) {
      case 'attendees':
        return <AttendeesTable attendees={props.attendees} setAttendees={props.setAttendees} formFields={props.formFields} onSendReminder={props.onSendReminder} />;
      case 'speakers':
        return <SpeakerManager speakers={props.speakers} setSpeakers={props.setSpeakers} />;
      case 'site':
        return <SiteManager siteContent={props.siteContent} setSiteContent={props.setSiteContent} headerImage={props.headerImage} setHeaderImage={props.setHeaderImage} />;
      case 'forms':
        return <FormManager formFields={props.formFields} setFormFields={props.setFormFields} />;
      default:
        return null;
    }
  };
  
  const TabButton: React.FC<{tab: AdminTab, label: string}> = ({tab, label}) => (
      <button 
        onClick={() => setActiveTab(tab)}
        className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${activeTab === tab ? 'bg-teal-500 text-white' : 'text-gray-300 hover:bg-slate-700'}`}
      >
          {label}
      </button>
  );

  return (
    <div className="bg-slate-900 min-h-screen text-white">
      <header className="bg-slate-800 shadow-md">
          <div className="container mx-auto px-4 py-4 flex justify-between items-center">
              <h1 className="text-xl font-bold">{t('adminDashboard')}</h1>
              <button onClick={props.onLogout} className="bg-slate-700 text-white text-xs px-3 py-1.5 rounded-md hover:bg-slate-600 transition-colors">
                {t('logout')}
              </button>
          </div>
      </header>
      <main className="container mx-auto px-4 py-10">
          <div className="mb-8">
              <div className="bg-slate-800 p-2 rounded-lg flex space-x-2">
                  <TabButton tab="attendees" label={t('manageAttendees')} />
                  <TabButton tab="speakers" label={t('speakers')} />
                  <TabButton tab="site" label={t('siteContent')} />
                  <TabButton tab="forms" label={t('forms')} />
              </div>
          </div>
          <div>
            {renderTabContent()}
          </div>
      </main>
    </div>
  );
};

export default AdminPanel;