# HASHORATECH admin + Groq assistant setup
Vercel deploys the functions in /api automatically. Add these variables in Vercel → Project → Settings → Environment Variables:
- GROQ_API_KEY — add your existing Groq key as a Vercel secret. It is not embedded in this repository.
- GROQ_MODEL — optional; defaults to openai/gpt-oss-120b.
- ADMIN_PASSWORD — create a strong unique admin password.
- ADMIN_SESSION_SECRET — random secret of at least 32 bytes.
- SUPABASE_URL — Supabase project URL.
- SUPABASE_SERVICE_ROLE_KEY — Supabase service-role secret; server-side only.
Run supabase-schema.sql once in Supabase SQL Editor, save variables, then redeploy.
Admin: open /admin.html. It is not linked in public navigation, uses noindex, signed HttpOnly Secure SameSite=Strict cookies, and an eight-hour session.
Contact enquiries are saved in Supabase. The existing mailto fallback remains if the inbox API is unavailable.
AI uses Groq's OpenAI-compatible API at https://api.groq.com/openai/v1. Chats are not stored by this app. Never put API or service-role secrets in browser code.
