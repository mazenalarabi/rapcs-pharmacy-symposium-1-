// Fix: Removed erroneous file marker from the start of the file.
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FormField, RegistrationData, SiteContent } from '../types';
import { toast } from 'react-hot-toast';

interface RegistrationFormProps {
  formFields: FormField[];
  onRegister: (data: RegistrationData) => Promise<void>;
  siteContent: SiteContent; // Pass siteContent for email
}

const RegistrationForm: React.FC<RegistrationFormProps> = ({ formFields, onRegister }) => {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language as 'en' | 'ar';

  const initialFormData = formFields.reduce((acc, field) => {
    acc[field.name] = field.type === 'checkbox' ? false : '';
    return acc;
  }, {} as RegistrationData);

  const [formData, setFormData] = useState<RegistrationData>(initialFormData);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);


  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};
    let isValid = true;
    formFields.forEach(field => {
      if (field.required) {
        if (field.type === 'checkbox' && !formData[field.name]) {
          newErrors[field.name] = t('fieldRequired');
          isValid = false;
        } else if (typeof formData[field.name] === 'string' && !(formData[field.name] as string).trim()) {
          newErrors[field.name] = t('fieldRequired');
          isValid = false;
        }
      }
      if (field.type === 'email' && formData[field.name] && !/\S+@\S+\.\S+/.test(formData[field.name] as string)) {
        newErrors[field.name] = t('invalidEmail');
        isValid = false;
      }
    });
    setErrors(newErrors);
    return isValid;
  };


  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    const isCheckbox = type === 'checkbox';
    setFormData(prev => ({
      ...prev,
      [name]: isCheckbox ? (e.target as HTMLInputElement).checked : value
    }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validate()) {
      toast.error(t('checkFormErrors'));
      return;
    }

    setIsSubmitting(true);
    toast.promise(
        onRegister(formData),
        {
            loading: t('submittingRegistration'),
            success: () => {
                setFormData(initialFormData);
                setIsSubmitting(false);
                return t('registrationSuccess');
            },
            error: (err) => {
                setIsSubmitting(false);
                return (err as Error)?.message || t('registrationError');
            }
        }
    );
  };

  const renderField = (field: FormField) => {
    const label = field.label[currentLang];
    const placeholder = field.placeholder ? field.placeholder[currentLang] : '';
    const error = errors[field.name];

    switch (field.type) {
      case 'text':
      case 'email':
        return (
          <div key={field.id}>
            <label htmlFor={field.id} className="block text-sm font-medium text-gray-300 mb-1">{label} {field.required && <span className="text-red-400">*</span>}</label>
            <input
              type={field.type}
              id={field.id}
              name={field.name}
              value={formData[field.name] as string || ''}
              onChange={handleChange}
              placeholder={placeholder}
              required={field.required}
              className={`w-full bg-slate-800 border ${error ? 'border-red-500' : 'border-slate-600'} rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-teal-500`}
            />
            {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
          </div>
        );
      case 'select':
        return (
            <div key={field.id}>
              <label htmlFor={field.id} className="block text-sm font-medium text-gray-300 mb-1">{label} {field.required && <span className="text-red-400">*</span>}</label>
              <select
                id={field.id}
                name={field.name}
                value={formData[field.name] as string || ''}
                onChange={handleChange}
                required={field.required}
                className={`w-full bg-slate-800 border ${error ? 'border-red-500' : 'border-slate-600'} rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-teal-500`}
              >
                <option value="">{t('pleaseSelect')}</option>
                {field.options?.map(option => (
                  <option key={option.value} value={option.value}>{option.label[currentLang]}</option>
                ))}
              </select>
              {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
            </div>
        );
      case 'checkbox':
         return (
             <div key={field.id} className="flex items-start">
                <div className="flex items-center h-5">
                    <input
                        id={field.id}
                        name={field.name}
                        type="checkbox"
                        checked={!!formData[field.name]}
                        onChange={handleChange}
                        className="focus:ring-teal-500 h-4 w-4 text-teal-600 border-gray-500 rounded"
                    />
                </div>
                <div className="ml-3 text-sm">
                    <label htmlFor={field.id} className="font-medium text-gray-300">{label} {field.required && <span className="text-red-400">*</span>}</label>
                     {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
                </div>
            </div>
         )
      default:
        return null;
    }
  };

  return (
    <section id="register" className="py-20 bg-slate-900">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center text-white mb-12">{t('register')}</h2>
        <div className="max-w-3xl mx-auto bg-slate-800 p-8 rounded-lg shadow-lg">
          <form onSubmit={handleSubmit} className="space-y-6" noValidate>
            {formFields.map(renderField)}
            <button type="submit" disabled={isSubmitting} className="w-full bg-teal-500 text-white font-bold py-3 px-6 rounded-lg text-lg hover:bg-teal-600 transition-transform transform hover:scale-105 disabled:bg-gray-500 disabled:scale-100">
              {isSubmitting ? t('submitting') : t('submitRegistration')}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default RegistrationForm;