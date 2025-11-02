// Fix: Removed erroneous file marker from the start of the file.
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Attendee, FormField } from '../types';
import AttendeeEditorModal from './AttendeeEditorModal';
import { toast } from 'react-hot-toast';

interface AttendeesTableProps {
  attendees: Attendee[];
  setAttendees: React.Dispatch<React.SetStateAction<Attendee[]>>;
  formFields: FormField[];
  onSendReminder: () => Promise<void>;
}

const AttendeesTable: React.FC<AttendeesTableProps> = ({ attendees, setAttendees, formFields, onSendReminder }) => {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language as 'en' | 'ar';
  const [editingAttendee, setEditingAttendee] = useState<Attendee | null>(null);

  const handleDelete = (id: string) => {
    if (window.confirm(t('confirmDeleteAttendee') as string)) {
        setAttendees(attendees.filter(a => a.id !== id));
        toast.success(t('attendeeDeleted'));
    }
  };
  
  const handleSave = (updatedAttendee: Attendee) => {
      setAttendees(attendees.map(a => a.id === updatedAttendee.id ? updatedAttendee : a));
      toast.success(t('attendeeUpdated'));
      setEditingAttendee(null);
  }

  const handleSendReminderClick = () => {
    if (window.confirm(t('confirmSendReminder') as string)) {
        toast.promise(
            onSendReminder(),
            {
                loading: t('sendingReminders'),
                success: t('remindersSentSuccess'),
                error: t('remindersSentError'),
            }
        );
    }
  };

  const getDisplayValue = (attendee: Attendee, field: FormField): string => {
    const value = attendee[field.name];
    if (field.type === 'select' && field.options) {
      const option = field.options.find(opt => opt.value === value);
      return option ? option.label[currentLang] : (value as string || '');
    }
     if (typeof value === 'boolean') {
        return value ? t('yes') : t('no');
     }
    return value as string || '';
  };

  const visibleFields = formFields.filter(f => ['text', 'email', 'select'].includes(f.type)).slice(0, 5); // Show first 5 fields

  return (
    <div>
        <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-semibold">{t('manageAttendees')}</h2>
            <button 
              onClick={handleSendReminderClick}
              className="bg-indigo-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-indigo-700 disabled:bg-gray-500 disabled:cursor-not-allowed"
              disabled={attendees.length === 0}
            >
              {t('sendReminderToAll')}
            </button>
        </div>

      <div className="bg-slate-700 rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left text-gray-300">
            <thead className="text-xs text-gray-200 uppercase bg-slate-800">
              <tr>
                {visibleFields.map(field => (
                    <th key={field.id} scope="col" className="px-6 py-3">{field.label[currentLang]}</th>
                ))}
                <th scope="col" className="px-6 py-3">{t('registrationDate')}</th>
                <th scope="col" className="px-6 py-3"><span className="sr-only">{t('actions')}</span></th>
              </tr>
            </thead>
            <tbody>
              {attendees.map(attendee => (
                <tr key={attendee.id} className="bg-slate-700 border-b border-slate-600 hover:bg-slate-600">
                    {visibleFields.map(field => (
                        <td key={field.id} className="px-6 py-4">{getDisplayValue(attendee, field)}</td>
                    ))}
                  <td className="px-6 py-4">{new Date(attendee.registrationDate).toLocaleDateString()}</td>
                  <td className="px-6 py-4 text-right space-x-2">
                    <button onClick={() => setEditingAttendee(attendee)} className="font-medium text-blue-400 hover:underline">{t('edit')}</button>
                    <button onClick={() => handleDelete(attendee.id)} className="font-medium text-red-400 hover:underline">{t('delete')}</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {attendees.length === 0 && (
            <p className="text-center py-8 text-gray-400">{t('noAttendeesYet')}</p>
          )}
        </div>
      </div>
      {editingAttendee && (
          <AttendeeEditorModal
            attendee={editingAttendee}
            formFields={formFields}
            onClose={() => setEditingAttendee(null)}
            onSave={handleSave}
          />
      )}
    </div>
  );
};

export default AttendeesTable;