import { readdirSync, writeFileSync } from "node:fs";
import { basename, join, resolve } from "node:path";
import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { ADVANCE_PERCENT, EMAIL, WHATSAPP_NUMBER, packageData } from "./src/content/booking.ts";
import { FOUNDER_PATH, founder } from "./src/content/founder.ts";

function founderMetadata(origin) {
  const url = `${origin}${FOUNDER_PATH}`;
  const title = `${founder.name} | Founder of Theki Studios & ${founder.organization}`;
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: founder.name,
    jobTitle: founder.title,
    worksFor: { "@type": "Organization", name: founder.organization },
    url: founder.portfolio,
    address: { "@type": "PostalAddress", addressLocality: founder.city, addressCountry: founder.country },
    email: founder.email,
  };
  const meta = (attribute, values) => Object.entries(values).map(([name, content]) => ({
    tag: "meta", attrs: { [attribute]: name, content },
  }));

  return [
    { tag: "link", attrs: { rel: "canonical", href: url } },
    ...meta("property", {
      "og:type": "profile",
      "og:site_name": "Theki Studios",
      "og:title": title,
      "og:description": founder.description,
      "og:url": url,
    }),
    ...meta("name", {
      description: founder.description,
      "twitter:card": "summary",
      "twitter:title": title,
      "twitter:description": founder.description,
    }),
    { tag: "script", attrs: { type: "application/ld+json" }, children: JSON.stringify(person).replaceAll("<", "\\u003c") },
  ];
}

function siteMetadata(origin) {
  return {
    name: "theki-site-metadata",
    transformIndexHtml(html, context) {
      if (basename(context.filename) === "founder.html") return founderMetadata(origin);
      const previewImage = `${origin}/studio/social-preview.jpg`;
      const studio = {
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        name: "Theki Studios",
        description: "Wedding photography and film in Kathmandu, with coverage for cars, portraits and events.",
        image: previewImage,
        ...(origin && { url: `${origin}/` }),
        areaServed: "Kathmandu Valley",
        email: EMAIL,
        telephone: `+${WHATSAPP_NUMBER}`,
        makesOffer: packageData.map((plan) => ({
          "@type": "Offer",
          name: `${plan.name} – ${plan.tagline}`,
          description: [...plan.includes, `${ADVANCE_PERCENT}% advance to confirm your date`].join(". "),
          price: plan.price,
          priceCurrency: "NPR",
          ...(origin && { url: `${origin}/#package-${plan.id}` }),
        })),
      };
      return {
        html: html.replaceAll('"/studio/social-preview.jpg"', `"${previewImage}"`),
        tags: [
          { tag: "script", attrs: { type: "application/ld+json" }, children: JSON.stringify(studio).replaceAll("<", "\\u003c") },
          ...(origin ? [
            { tag: "link", attrs: { rel: "canonical", href: `${origin}/` } },
            { tag: "meta", attrs: { property: "og:url", content: `${origin}/` } },
          ] : []),
        ],
      };
    },
    writeBundle({ dir }) {
      if (!origin) return;
      const largestByPhoto = new Map();
      for (const name of readdirSync("public/images")) {
        const match = /^([a-z0-9-]+)-(\d+)\.webp$/.exec(name);
        if (!match) continue;
        const [, baseName, rawWidth] = match;
        const width = Number(rawWidth);
        if (width > (largestByPhoto.get(baseName)?.width ?? 0)) {
          largestByPhoto.set(baseName, { name, width });
        }
      }
      const galleryImages = Array.from(largestByPhoto.values(), ({ name }) => `/images/${name}`);
      const imageUrls = ["/studio/hero.webp", ...galleryImages]
        .map((path) => `    <image:image><image:loc>${origin}${path}</image:loc></image:image>`)
        .join("\n");
      writeFileSync(join(dir, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
  <url>
    <loc>${origin}/</loc>
${imageUrls}
  </url>
  <url><loc>${origin}${FOUNDER_PATH}</loc></url>
</urlset>
`);
      writeFileSync(join(dir, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\n`);
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "VITE_");
  const deploymentDomain = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  const siteUrl = env.VITE_SITE_URL || (deploymentDomain ? `https://${deploymentDomain}` : "");
  const origin = siteUrl ? new URL(siteUrl).origin : "";

  return {
    plugins: [react(), tailwindcss(), siteMetadata(origin)],
    css: {
      postcss: {},
    },
    build: {
      rollupOptions: {
        input: {
          home: resolve("index.html"),
          founder: resolve("founder.html"),
        },
      },
    },
    server: {
      host: "0.0.0.0",
      port: 3000,
      strictPort: true,
    },
  };
});
