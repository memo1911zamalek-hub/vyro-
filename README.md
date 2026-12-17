# VYRO Creative Agency — Admin Edition
This package includes a private dashboard for the owner to upload, publish and delete portfolio designs.

## Setup
1. Create a project at https://supabase.com/.
2. In Authentication → Users, create your own admin user with your email and a strong password. Disable public sign-ups if enabled.
3. Open SQL Editor, replace every `OWNER_EMAIL_HERE` in `supabase-setup.sql` with your exact admin email, then run the SQL.
4. Copy the Supabase Project URL and anon/publishable key from Project Settings → API.
5. Add those values and your admin email to `config.js`. Never use a service_role/secret key.
6. Upload all package files to the root of your GitHub repository and enable GitHub Pages.
7. Visit `https://YOUR-USERNAME.github.io/YOUR-REPOSITORY/admin.html`, sign in, and upload your designs. They will appear in the public site's portfolio.

## Security and limitations
RLS policies restrict uploads and deletes to the configured owner email. Visitors can view published portfolio items but cannot upload or delete. Do not share your admin password or put a service_role key in website files. The dashboard manages portfolio images, titles, categories and descriptions; changing other page text/layout still requires editing site files. Cloud publishing only works after you complete the Supabase setup.

## WhatsApp
The contact form number is still a placeholder in `script.js`. Replace `218XXXXXXXXX` with your WhatsApp number in international digits-only format.
