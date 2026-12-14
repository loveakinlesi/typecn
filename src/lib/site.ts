export const GITHUB_URL = "https://github.com/loveakinlesi/typecn";

const host =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const SITE_URL = host.replace(/\/$/, "");

export const INSTALL_COMMAND = `npx shadcn@latest add ${SITE_URL}/r/text.json`;
