import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Attendee, FormField } from '../types';

interface AttendeeEditorModalProps {
  attendee: Attendee;
  formFields: FormField[];
  onClose: () => void;
  onSave: (attendee: Attendee) => void;
}

const AttendeeEditorModal: React.FC<AttendeeEditorModalProps> = ({ attendee, formFields, onClose, onSave }) => {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language as 'en' | 'ar';
  const [formData, setFormData] = useState<Attendee>(attendee);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    onSave(formData);
    onClose();
  };

  const renderField = (field: FormField) => {
    const label = field.label[currentLang];
    
    switch (field.type) {
      case 'select':
        return (
          <div key={field.id} className="mb-4">
            <label className="block text-sm text-gray-300 mb-1">{label}</label>
            <select
              name={field.name}
              value={formData[field.name] as string || ''}
              onChange={handleChange}
              className="w-full bg-slate-700 p-2 rounded"
            >
              {field.options?.map(opt => (
                <option key={opt.value} value={opt.value}>{opt.label[currentLang]}</option>
              ))}
            </select>
          </div>
        );
      default:
        return (
          <div key={field.id} className="mb-4">
            <label className="block text-sm text-gray-300 mb-1">{label}</label>
            <input
              type={field.type}
              name={field.name}
              value={formData[field.name] as string || ''}
              onChange={handleChange}
              className="w-full bg-slate-700 p-2 rounded"
            />
          </div>
        );
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 backdrop-blur-sm">
      <div className="bg-slate-800 p-8 rounded-lg shadow-xl w-full max-w-lg ring-1 ring-white/10 max-h-[90vh] overflow-y-auto">
        <h3 className="text-xl font-medium mb-6">{t('editAttendee')}</h3>
        <div className="space-y-4">
            {formFields.map(renderField)}
        </div>
        <div className="flex justify-end space-x-4 mt-8">
          <button onClick={onClose} className="bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700">{t('cancel')}</button>
          <button onClick={handleSave} className="bg-teal-500 text-white px-4 py-2 rounded hover:bg-teal-600">{t('saveChanges')}</button>
        </div>
      </div>
    </div>
  );
};

export default AttendeeEditorModal;
