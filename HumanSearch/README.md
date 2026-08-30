# HumanSearch — production authentication

This version uses Supabase Auth with cookie-based SSR sessions instead of localStorage.

## 1. Create the backend

Create a Supabase project.

In Supabase SQL Editor, run:

`supabase/schema.sql`

## 2. Configure environment variables

Copy `.env.example` to `.env.local` and fill in:

```env
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=...
```

Supabase's current Next.js SSR setup uses `@supabase/ssr`, a browser client, a server client, and middleware/proxy-based session refresh. See the official Supabase documentation.

## 3. Configure Auth URLs

In Supabase Authentication URL Configuration:

- Site URL: your production URL
- Redirect URL: `http://localhost:3000/auth/callback`
- Redirect URL: `https://YOUR-DOMAIN.com/auth/callback`
- Password reset redirect: `https://YOUR-DOMAIN.com/reset-password`

For Google login, enable Google under Authentication → Providers and add the OAuth credentials requested by Supabase.

## 4. Install and run

```bash
npm install
npm run dev
```

Production:

```bash
npm run build
npm start
```

## Security

Authentication is handled by Supabase Auth, not browser localStorage. Passwords are handled by the auth provider and sessions use SSR cookies.

The contact form writes to `contact_messages` and uses Row Level Security so an authenticated sender can only insert messages as themselves and read their own sent messages.

Before launch, review all RLS policies and replace the demo/static people dataset with the production `profiles` data model if profiles are to be user-generated.

## Real profile setup

If you already created the original `profiles` table, run `supabase/profile_migration.sql` once in Supabase SQL Editor. Then restart the Next.js dev server and open `/profile`.

The header email is now a clickable link to **My Profile**, where the signed-in user can edit their name, role, location, skills, bio, and profile-photo URL. The existing RLS policy limits profile updates to the signed-in owner.

Do not commit `.env.local` or any service-role/secret key.
