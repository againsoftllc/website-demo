import { findLegacyImage } from "@/lib/shop/api";

/* The previous shop served product photos at /image/catalog/… (and resized copies at /image/cache/…).
   Google Images and other sites still link there: 301 to the imported copy, 404 when there is none. */
export const runtime = "nodejs";

type Ctx = { params: Promise<{ path: string[] }> };

export async function GET(req: Request, ctx: Ctx) {
  const { path } = await ctx.params;
  const url = await findLegacyImage(path.join("/"));
  if (!url) return new Response("Not found", { status: 404 });
  return Response.redirect(new URL(url, req.url), 301);
}

export const HEAD = GET;
