// Vercel Function — deployed automatically next to the static site. URL: POST /api/contact
import { handleContact } from '../src/server/contact-handler';

export async function POST(request: Request) {
  return handleContact(request);
}
export function GET() {
  return new Response('Method Not Allowed', { status: 405, headers: { allow: 'POST' } });
}
