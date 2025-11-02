// Fix: Removed erroneous file marker from the start of the file.
import { Attendee, FormField, LocalizedString, SiteContent } from '../types';

const getLocalizedValue = (label: LocalizedString, lang: 'en' | 'ar'): string => {
  return label[lang] || label.en;
};

const createEmailTemplate = (title: string, content: string, lang: 'en' | 'ar', symposiumName: string) => `
<!DOCTYPE html>
<html dir="${lang === 'ar' ? 'rtl' : 'ltr'}" lang="${lang}">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${title}</title>
    <style>
        body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji', 'Segoe UI Symbol'; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 20px auto; padding: 20px; border: 1px solid #ddd; border-radius: 8px; background-color: #f9f9f9; }
        .header { background-color: #0d9488; color: white; padding: 20px; text-align: center; border-radius: 8px 8px 0 0; }
        .content { padding: 20px; }
        .footer { text-align: center; font-size: 0.8em; color: #777; margin-top: 20px; }
        h1 { color: #0f172a; }
        strong { color: #0f172a; }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>${symposiumName}</h1>
        </div>
        <div class="content">
            <h2>${title}</h2>
            ${content}
        </div>
        <div class="footer">
            <p>&copy; ${new Date().getFullYear()} ${symposiumName}. All rights reserved.</p>
        </div>
    </div>
</body>
</html>
`;

export const sendConfirmationEmail = (attendee: Attendee, formFields: FormField[], siteContent: SiteContent, lang: 'en' | 'ar'): void => {
  console.log(`--- SIMULATING: Sending Confirmation Email to ${attendee.email as string} ---`);
  
  const symposiumName = getLocalizedValue(siteContent.symposiumName, lang);
  const title = lang === 'ar' ? 'تم تأكيد تسجيلك بنجاح!' : 'Registration Confirmed!';

  let detailsHtml = `<p>${lang === 'ar' ? `مرحبًا ${attendee.fullName as string},` : `Dear ${attendee.fullName as string},`}</p>`;
  detailsHtml += `<p>${lang === 'ar' ? `شكرًا لتسجيلك في ${symposiumName}. يسعدنا انضمامك إلينا.` : `Thank you for registering for the ${symposiumName}. We are delighted to have you.`}</p>`;
  detailsHtml += `<h3>${lang === 'ar' ? 'تفاصيل تسجيلك:' : 'Your Registration Details:'}</h3><ul>`;

  formFields.forEach(field => {
    if (attendee[field.name] !== undefined && field.type !== 'checkbox') {
      const label = getLocalizedValue(field.label, lang);
      let value = attendee[field.name];
      if (field.type === 'select' && field.options) {
        const option = field.options.find(o => o.value === value);
        if (option) {
          value = getLocalizedValue(option.label, lang);
        }
      }
      detailsHtml += `<li><strong>${label}:</strong> ${value as string}</li>`;
    }
  });

  detailsHtml += `</ul><p>${lang === 'ar' ? 'نتطلع لرؤيتك في الملتقى!' : 'We look forward to seeing you at the symposium!'}</p>`;

  const htmlBody = createEmailTemplate(title, detailsHtml, lang, symposiumName);

  console.log(htmlBody);
  console.log(`--- Email "sent" to ${attendee.email as string} ---`);
};

export const sendReminderEmail = (attendees: Attendee[], siteContent: SiteContent, lang: 'en' | 'ar'): Promise<void> => {
    return new Promise((resolve) => {
        console.log(`--- SIMULATING: Sending Bulk Reminder to ${attendees.length} attendees ---`);
        
        const symposiumName = getLocalizedValue(siteContent.symposiumName, lang);
        const eventDate = getLocalizedValue(siteContent.date, lang);
        const eventTime = getLocalizedValue(siteContent.time, lang);
        const title = lang === 'ar' ? `تذكير بموعد: ${symposiumName}` : `Event Reminder: ${symposiumName}`;
    
        attendees.forEach(attendee => {
            let contentHtml = `<p>${lang === 'ar' ? `مرحبًا ${attendee.fullName as string},` : `Dear ${attendee.fullName as string},`}</p>`;
            contentHtml += `<p>${lang === 'ar' ? 'هذا تذكير ودي بالملتقى القادم.' : 'This is a friendly reminder about the upcoming symposium.'}</p>`;
            contentHtml += `<h3>${lang === 'ar' ? 'تفاصيل الحدث:' : 'Event Details:'}</h3><ul>`;
            contentHtml += `<li><strong>${lang === 'ar' ? 'الحدث' : 'Event'}:</strong> ${symposiumName}</li>`;
            contentHtml += `<li><strong>${lang === 'ar' ? 'التاريخ' : 'Date'}:</strong> ${eventDate}</li>`;
            contentHtml += `<li><strong>${lang === 'ar' ? 'الوقت' : 'Time'}:</strong> ${eventTime}</li>`;
            contentHtml += `</ul><p>${lang === 'ar' ? 'نتطلع لرؤيتك هناك!' : 'We look forward to seeing you there!'}</p>`;

            const htmlBody = createEmailTemplate(title, contentHtml, lang, symposiumName);
    
            console.log(`--- Sending Reminder to: ${attendee.email as string} ---`);
            // In a real app, you'd log the HTML body for inspection if needed, not for every user.
            // For this simulation, we'll log it for the first user only to avoid spamming the console.
            if (attendees.indexOf(attendee) === 0) {
                console.log(htmlBody);
            }
        });
    
        console.log(`--- Bulk Reminder "sent" to all ${attendees.length} attendees ---`);
        resolve();
    });
};