ValidPoint Solutions - Static Website (HTML/CSS/JS)
Hosting: Render Static Site

Replace these placeholders:
1) WhatsApp number in js/main.js (WHATSAPP_NUMBER)
2) Email address in footer + contact page (hello@validpointsolutions.com)
3) EmailJS keys in js/contact.js (SERVICE_ID, TEMPLATE_ID, PUBLIC_KEY)
4) Portfolio items in js/data.js (links, images, descriptions)

EmailJS Setup:
- Create EmailJS account
- Create an Email Service + Template
- Put the IDs + Public Key into js/contact.js
- Ensure template variables match the form fields in contact.js

Deploy on Render:
- New > Static Site
- Build Command: (leave empty)
- Publish Directory: . (root)
