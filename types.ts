// Fix: Defined all necessary types for the application.
export interface LocalizedString {
  en: string;
  ar: string;
}

export interface Speaker {
  id: string;
  name: string;
  title: string;
  bio: string;
  imageUrl: string;
}

export type FormFieldType = 'text' | 'email' | 'select' | 'textarea' | 'checkbox';

export interface FormFieldOption {
  value: string;
  label: LocalizedString;
}

export interface FormField {
  id: string;
  name: string;
  type: FormFieldType;
  label: LocalizedString;
  placeholder?: LocalizedString;
  required: boolean;
  options?: FormFieldOption[];
}

export interface RegistrationData {
  [key: string]: string | boolean | number | undefined;
}

export interface Attendee extends RegistrationData {
  id: string;
  registrationDate: string;
}

export interface Message {
  sender: 'user' | 'bot';
  text: string;
}

export interface SiteContent {
  symposiumName: LocalizedString;
  date: LocalizedString;
  time: LocalizedString;
  organizedBy: LocalizedString;
  contactInfo: {
    email: LocalizedString;
    phone: LocalizedString;
  };
}