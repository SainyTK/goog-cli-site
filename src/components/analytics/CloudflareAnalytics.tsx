import Script from "next/script";
import { CLOUDFLARE_ANALYTICS_TOKEN, CLOUDFLARE_BEACON_URL } from "@/constants";

const BEACON_CONFIG = JSON.stringify({
  token: CLOUDFLARE_ANALYTICS_TOKEN,
  spa: true,
});

export function CloudflareAnalytics() {
  if (process.env.NODE_ENV !== "production") {
    return null;
  }
  return (
    <Script
      src={CLOUDFLARE_BEACON_URL}
      data-cf-beacon={BEACON_CONFIG}
      strategy="afterInteractive"
    />
  );
}
