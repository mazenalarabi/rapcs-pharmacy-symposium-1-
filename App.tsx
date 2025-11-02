// Fix: Removed erroneous file marker from the start of the file.
import React from 'react';
import { Toaster } from 'react-hot-toast';
import useStickyState from './hooks/useStickyState';

// Components
import Header from './components/Header';
import Hero from './components/Hero';
import Speakers from './components/Speakers';
import RegistrationForm from './components/RegistrationForm';
import Footer from './components/Footer';
import Chatbot from './components/Chatbot';
import AdminPanel from './components/AdminPanel';

// Types
import { Speaker, Attendee, SiteContent, FormField, RegistrationData } from './types';

// Services
import { sendConfirmationEmail, sendReminderEmail } from './services/emailService';
import { useTranslation } from 'react-i18next';

// Data is inlined to adhere to project constraints (no new files).
const initialSpeakers: Speaker[] = [
  {
    "id": "speaker-1",
    "name": "Dr. Abdullah Al-Ghamdi",
    "title": "Head of Clinical Pharmacy, KFSH&RC",
    "bio": "Pioneering advancements in oncology pharmacy and personalized medicine.",
    "imageUrl": "https://i.pravatar.cc/300?u=speaker1"
  },
  {
    "id": "speaker-2",
    "name": "Dr. Fatima Al-Zahrani",
    "title": "Pharmaceutical Care Consultant",
    "bio": "Expert in medication therapy management and patient safety protocols.",
    "imageUrl": "https://i.pravatar.cc/300?u=speaker2"
  },
  {
    "id": "speaker-3",
    "name": "Dr. Yousef Al-Mutairi",
    "title": "Director of Pharmacy, Rafha General Hospital",
    "bio": "Focused on optimizing hospital pharmacy operations and digital health integration.",
    "imageUrl": "https://i.pravatar.cc/300?u=speaker3"
  }
];

const initialFormFields: FormField[] = [
  {
    "id": "ff-1",
    "name": "fullName",
    "type": "text",
    "label": { "en": "Full Name", "ar": "الاسم الكامل" },
    "placeholder": { "en": "Enter your full name", "ar": "أدخل اسمك الكامل" },
    "required": true
  },
  {
    "id": "ff-2",
    "name": "email",
    "type": "email",
    "label": { "en": "Email Address", "ar": "البريد الإلكتروني" },
    "placeholder": { "en": "you@example.com", "ar": "you@example.com" },
    "required": true
  },
  {
    "id": "ff-3",
    "name": "affiliation",
    "type": "text",
    "label": { "en": "Affiliation / Organization", "ar": "جهة العمل" },
    "placeholder": { "en": "e.g., Ministry of Health", "ar": "مثال: وزارة الصحة" },
    "required": true
  },
  {
    "id": "ff-4",
    "name": "position",
    "type": "select",
    "label": { "en": "Position", "ar": "المنصب" },
    "required": true,
    "options": [
      { "value": "pharmacist", "label": { "en": "Pharmacist", "ar": "صيدلي" } },
      { "value": "physician", "label": { "en": "Physician", "ar": "طبيب" } },
      { "value": "nurse", "label": { "en": "Nurse", "ar": "ممرض" } },
      { "value": "student", "label": { "en": "Student", "ar": "طالب" } },
      { "value": "other", "label": { "en": "Other", "ar": "آخر" } }
    ]
  },
   {
    "id": "ff-5",
    "name": "terms",
    "type": "checkbox",
    "label": { "en": "I agree to the terms and conditions.", "ar": "أوافق على الشروط والأحكام." },
    "required": true,
    "options": []
  }
];

const initialSiteContent: SiteContent = {
  "symposiumName": {
    "en": "1st RAPCS Pharmacy Symposium",
    "ar": "الملتقى العلمي الأول في الرعاية الصيدلانية المتقدمة"
  },
  "date": {
    "en": "November 20, 2025",
    "ar": "20 نوفمبر 2025"
  },
  "time": {
    "en": "8:00 AM - 3:00 PM",
    "ar": "8:00 صباحاً - 3:00 مساءً"
  },
  "organizedBy": {
    "en": "Rafha General Hospital in collaboration with King Faisal Specialist Hospital & Research Centre.",
    "ar": "مستشفى رفحاء العام بالتعاون مع مستشفى الملك فيصل التخصصي ومركز الأبحاث."
  },
  "contactInfo": {
    "email": {
      "en": "contact@rapcs-symposium.com",
      "ar": "contact@rapcs-symposium.com"
    },
    "phone": {
      "en": "+966 11 123 4567",
      "ar": "+٩٦٦ ١١ ١٢٣ ٤٥٦٧"
    }
  }
};

const initialHeaderImage: string = 'https://placehold.co/1200x400/0f172a/0d9488?text=1st+RAPCS+Pharmacy+Symposium';

function App() {
  const { i18n } = useTranslation();
  const currentLang = i18n.language as 'en' | 'ar';
  
  const [isAdmin, setIsAdmin] = useStickyState(false, 'isAdmin');
  const [speakers, setSpeakers] = useStickyState<Speaker[]>(initialSpeakers, 'speakers');
  const [attendees, setAttendees] = useStickyState<Attendee[]>([], 'attendees');
  const [formFields, setFormFields] = useStickyState<FormField[]>(initialFormFields, 'formFields');
  const [siteContent, setSiteContent] = useStickyState<SiteContent>(initialSiteContent, 'siteContent');
  const [headerImage, setHeaderImage] = useStickyState<string>(initialHeaderImage, 'headerImage');

  const handleRegister = (data: RegistrationData): Promise<void> => {
    return new Promise((resolve) => {
        const newAttendee: Attendee = {
          ...data,
          id: new Date().toISOString(),
          registrationDate: new Date().toISOString(),
        };
        setAttendees(prev => [...prev, newAttendee]);
        sendConfirmationEmail(newAttendee, formFields, siteContent, currentLang);
        resolve();
    });
  };
  
  const handleSendReminder = (): Promise<void> => {
      return sendReminderEmail(attendees, siteContent, currentLang);
  }
  
  const handleAdminLogin = () => {
      setIsAdmin(true);
  };
  
  const handleAdminLogout = () => {
      setIsAdmin(false);
  }

  if (isAdmin) {
    return (
      <>
        <Toaster position="bottom-center" reverseOrder={false} />
        <AdminPanel
          attendees={attendees}
          setAttendees={setAttendees}
          speakers={speakers}
          setSpeakers={setSpeakers}
          siteContent={siteContent}
          setSiteContent={setSiteContent}
          formFields={formFields}
          setFormFields={setFormFields}
          headerImage={headerImage}
          setHeaderImage={setHeaderImage}
          onLogout={handleAdminLogout}
          onSendReminder={handleSendReminder}
        />
      </>
    );
  }

  return (
    <div className="bg-slate-900">
      <Toaster position="bottom-center" reverseOrder={false} />
      <Header onAdminLogin={handleAdminLogin} />
      <main>
        <Hero content={siteContent} headerImage={headerImage} />
        <Speakers speakers={speakers} />
        <RegistrationForm formFields={formFields} onRegister={handleRegister} siteContent={siteContent} />
      </main>
      <Footer content={siteContent} />
      <Chatbot />
    </div>
  );
}

export default App;