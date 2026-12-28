import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "BuyWise AI",
    short_name: "BuyWise",
    description: "Smart AI shopping assistant for product search, comparison, and deep research.",
    start_url: "/",
    display: "standalone",
  };
}
