import config from "@payload-config";
import { draftMode } from "next/headers";
import { redirect } from "next/navigation";
import { getPayload } from "payload";

/**
 * GET /api/preview?path=/solutions/schools: turns on Next.js draft mode for a
 * signed-in CMS user (the /admin session cookie), then opens the page, which
 * then shows drafts too (noindex). The CMS "Preview" button links here.
 */
export async function GET(request: Request) {
  const path = new URL(request.url).searchParams.get("path") ?? "/";
  if (!path.startsWith("/") || path.startsWith("//")) return new Response("Invalid path.", { status: 400 });
  const payload = await getPayload({ config });
  const { user } = await payload.auth({ headers: request.headers });
  if (!user) return new Response("Sign in to /admin to preview drafts.", { status: 401 });
  (await draftMode()).enable();
  redirect(path);
}
