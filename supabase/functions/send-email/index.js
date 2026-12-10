import { createSendEmailHandler, parseMailerUrls } from './core.mjs';

const env = name => Deno.env.get(name) || '';
const rawUrls = env('MAILER_WEBHOOK_URLS') || env('MAILER_WEBHOOK_URL');

Deno.serve(createSendEmailHandler({
  hookSecret: env('SEND_EMAIL_HOOK_SECRET'),
  mailerUrls: parseMailerUrls(rawUrls),
  mailerSecret: env('MAILER_WEBHOOK_SECRET'),
  supabaseUrl: env('SUPABASE_URL')
}));
