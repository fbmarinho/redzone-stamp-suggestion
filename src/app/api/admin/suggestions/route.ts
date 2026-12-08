import { getAdminSuggestions } from "@/lib/admin-data";

const privateHeaders = {
  "Cache-Control": "private, no-store",
  Vary: "Cookie",
};

export async function GET() {
  const suggestions = await getAdminSuggestions();

  if (suggestions === null) {
    return Response.json(
      { error: "Autenticação administrativa necessária." },
      { status: 401, headers: privateHeaders },
    );
  }

  return Response.json({ suggestions }, { headers: privateHeaders });
}
