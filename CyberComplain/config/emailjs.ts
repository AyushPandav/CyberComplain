// EmailJS Configuration for sending emails directly from the app
// No backend server needed! Emails are sent via EmailJS's HTTPS API.
//
// SETUP INSTRUCTIONS:
// 1. Go to https://www.emailjs.com and create a free account (200 emails/month)
// 2. Go to "Email Services" → Add Service → Choose Gmail → Connect your Gmail
//    - Copy the Service ID (e.g. "service_abc123")
// 3. Go to "Email Templates" → Create New Template
//    - Set up TWO templates:
//      a) User confirmation template (sent to reporter)
//      b) Admin notification template (sent to you)
//    - Use template variables like {{ticketId}}, {{crimeType}}, {{description}}, etc.
//    - Copy both Template IDs
// 4. Go to "Account" → Copy your Public Key
// 5. Fill in the values below:

export const EMAILJS_CONFIG = {
  PUBLIC_KEY: 'YOUR_PUBLIC_KEY',        // From EmailJS Account page
  SERVICE_ID: 'YOUR_SERVICE_ID',        // From EmailJS Email Services
  USER_TEMPLATE_ID: 'YOUR_USER_TEMPLATE_ID',   // Template for user confirmation
  ADMIN_TEMPLATE_ID: 'YOUR_ADMIN_TEMPLATE_ID', // Template for admin notification
  ADMIN_EMAIL: 'pandavayush45b@gmail.com',      // Your admin email
};

// Send email using EmailJS REST API (works from React Native)
export async function sendEmailJS(
  templateId: string,
  templateParams: Record<string, string>
): Promise<boolean> {
  try {
    const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        service_id: EMAILJS_CONFIG.SERVICE_ID,
        template_id: templateId,
        user_id: EMAILJS_CONFIG.PUBLIC_KEY,
        template_params: templateParams,
      }),
    });

    if (response.status === 200) {
      return true;
    }
    console.error('EmailJS error:', response.status, await response.text());
    return false;
  } catch (error) {
    console.error('EmailJS fetch error:', error);
    return false;
  }
}
