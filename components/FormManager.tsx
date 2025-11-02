import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FormField, FormFieldType, FormFieldOption } from '../types';

interface FormManagerProps {
    formFields: FormField[];
    setFormFields: React.Dispatch<React.SetStateAction<FormField[]>>;
}

const FormManager: React.FC<FormManagerProps> = ({ formFields, setFormFields }) => {
  const { t } = useTranslation();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingField, setEditingField] = useState<FormField | null>(null);

  const handleAddField = () => {
    setEditingField({
      id: new Date().toISOString(),
      name: '',
      type: 'text',
      label: { en: '', ar: '' },
      required: false,
      options: []
    });
    setIsModalOpen(true);
  };
  
  const handleEditField = (field: FormField) => {
    setEditingField(field);
    setIsModalOpen(true);
  };

  const handleDeleteField = (id: string) => {
    setFormFields(formFields.filter(f => f.id !== id));
  };

  const handleSaveField = (field: FormField) => {
    if (formFields.some(f => f.id === field.id)) {
      setFormFields(formFields.map(f => f.id === field.id ? field : f));
    } else {
      setFormFields([...formFields, field]);
    }
    setIsModalOpen(false);
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-semibold">{t('manageForms')}</h2>
        <button onClick={handleAddField} className="bg-teal-500 text-white font-semibold py-2 px-4 rounded-md hover:bg-teal-600">{t('addNewField')}</button>
      </div>

      <div className="bg-slate-700 p-4 rounded-lg space-y-3">
        {formFields.map(field => (
          <div key={field.id} className="flex items-center justify-between bg-slate-800 p-3 rounded">
            <div>
              <p className="font-medium">{field.label.en} / {field.label.ar}</p>
              <p className="text-xs text-gray-400">
                {t('type')}: <span className="font-mono bg-slate-600 px-1 rounded">{field.type}</span> | 
                {t('name')}: <span className="font-mono bg-slate-600 px-1 rounded">{field.name}</span> | 
                {field.required ? t('required') : t('optional')}
              </p>
            </div>
            <div className="space-x-2">
              <button onClick={() => handleEditField(field)} className="bg-blue-600 text-white px-3 py-1 rounded text-sm hover:bg-blue-700">{t('edit')}</button>
              <button onClick={() => handleDeleteField(field.id)} className="bg-red-600 text-white px-3 py-1 rounded text-sm hover:bg-red-700">{t('delete')}</button>
            </div>
          </div>
        ))}
      </div>

      {isModalOpen && editingField && (
        <FieldEditorModal
          field={editingField}
          onClose={() => setIsModalOpen(false)}
          onSave={handleSaveField}
        />
      )}
    </div>
  );
};


// Field Editor Modal Component
interface FieldEditorModalProps {
    field: FormField;
    onClose: () => void;
    onSave: (field: FormField) => void;
}
const FieldEditorModal: React.FC<FieldEditorModalProps> = ({ field, onClose, onSave }) => {
    const { t } = useTranslation();
    const [currentField, setCurrentField] = useState<FormField>(field);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value, type } = e.target;
        if (name === 'label.en' || name === 'label.ar') {
            const lang = name.split('.')[1];
            setCurrentField(prev => ({ ...prev, label: { ...prev.label, [lang]: value } }));
        } else {
             setCurrentField(prev => ({ ...prev, [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value }));
        }
    };

    const handleOptionChange = (index: number, lang: 'en' | 'ar', value: string) => {
        const newOptions = [...(currentField.options || [])];
        newOptions[index].label[lang] = value;
        setCurrentField(prev => ({ ...prev, options: newOptions }));
    };
    
    const addOption = () => {
         const newOption: FormFieldOption = { value: '', label: { en: '', ar: '' } };
         setCurrentField(prev => ({ ...prev, options: [...(prev.options || []), newOption] }));
    }

    return (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 backdrop-blur-sm">
            <div className="bg-slate-800 p-8 rounded-lg shadow-xl w-full max-w-lg ring-1 ring-white/10">
                <h3 className="text-xl font-medium mb-4">{t('editField')}</h3>
                {/* Form fields for editing */}
                <div className="space-y-4">
                    <div>
                        <label className="block text-sm">{t('labelEN')}</label>
                        <input name="label.en" value={currentField.label.en} onChange={handleChange} className="w-full bg-slate-700 p-2 rounded" />
                    </div>
                    <div>
                        <label className="block text-sm">{t('labelAR')}</label>
                        <input name="label.ar" value={currentField.label.ar} onChange={handleChange} className="w-full bg-slate-700 p-2 rounded" />
                    </div>
                    <div>
                        <label className="block text-sm">{t('fieldName')}</label>
                        <input name="name" value={currentField.name} onChange={handleChange} className="w-full bg-slate-700 p-2 rounded" />
                    </div>
                    <div>
                        <label className="block text-sm">{t('fieldType')}</label>
                        <select name="type" value={currentField.type} onChange={handleChange} className="w-full bg-slate-700 p-2 rounded">
                            <option value="text">Text</option>
                            <option value="email">Email</option>
                            <option value="select">Select</option>
                        </select>
                    </div>
                     <div className="flex items-center">
                        <input type="checkbox" name="required" checked={currentField.required} onChange={handleChange} className="h-4 w-4 rounded border-gray-300 text-teal-600 focus:ring-teal-500" />
                        <label className="ml-2 block text-sm">{t('required')}</label>
                    </div>
                    {currentField.type === 'select' && (
                        <div>
                            <h4 className="text-lg mt-4 mb-2">{t('options')}</h4>
                            {currentField.options?.map((opt, index) => (
                                <div key={index} className="flex gap-2 mb-2">
                                    <input placeholder={t('optionValue')} value={opt.value} onChange={e => {
                                        const newOptions = [...currentField.options!];
                                        newOptions[index].value = e.target.value;
                                        setCurrentField(prev => ({ ...prev, options: newOptions}));
                                    }} className="w-1/3 bg-slate-600 p-1 rounded" />
                                    <input placeholder={t('optionLabelEN')} value={opt.label.en} onChange={e => handleOptionChange(index, 'en', e.target.value)} className="w-1/3 bg-slate-600 p-1 rounded" />
                                    <input placeholder={t('optionLabelAR')} value={opt.label.ar} onChange={e => handleOptionChange(index, 'ar', e.target.value)} className="w-1/3 bg-slate-600 p-1 rounded" />
                                </div>
                            ))}
                            <button onClick={addOption} className="text-sm text-teal-400 hover:text-teal-300">{t('addOption')}</button>
                        </div>
                    )}
                </div>
                <div className="flex justify-end space-x-4 mt-6">
                    <button onClick={onClose} className="bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700">{t('cancel')}</button>
                    <button onClick={() => onSave(currentField)} className="bg-teal-500 text-white px-4 py-2 rounded hover:bg-teal-600">{t('save')}</button>
                </div>
            </div>
        </div>
    );
}

export default FormManager;