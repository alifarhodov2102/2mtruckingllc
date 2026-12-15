import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export const dynamic = "force-static";

const routes = ["", "about/", "services/", "history/", "gallery/", "apply/", "contact/", "privacy/", "cookie-policy/", "terms-of-service/"];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((r) => ({ url: `${site.url}/${r}`, lastModified: new Date(), priority: r === "" ? 1 : r === "apply/" ? 0.9 : 0.7 }));
}
