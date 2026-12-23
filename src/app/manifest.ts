import type { MetadataRoute } from "next";
import { BASE } from "@/lib/site";
export const dynamic = "force-static";
export default function manifest(): MetadataRoute.Manifest {
  return { name: "Search expert roadmap", short_name: "Search roadmap", start_url: `${BASE}/`, scope: `${BASE}/`, display: "standalone", background_color: "#fafafa", theme_color: "#fafafa", icons: [{ src: `${BASE}/icon.svg`, sizes: "any", type: "image/svg+xml" }] };
}
