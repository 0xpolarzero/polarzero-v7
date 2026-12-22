import { generateProfilePdf } from "@/lib/pdf";

export const prerender = true;

export async function GET() {
  const pdf = await generateProfilePdf();

  return new Response(new Uint8Array(pdf), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": 'inline; filename="antton-lepretre.pdf"',
      "Cache-Control": "public, max-age=3600",
    },
  });
}
