import { NextApiRequest, NextApiResponse } from 'next';

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  const robotsTxt = `User-agent: *
Allow: /

# Allow LinkedIn bot specifically (all versions)
User-agent: LinkedInBot
Allow: /

User-agent: LinkedInBot/1.0
Allow: /

User-agent: LinkedInBot/2.0
Allow: /

User-agent: LinkedInBot/3.0
Allow: /

User-agent: LinkedInBot/4.0
Allow: /

User-agent: LinkedInBot/5.0
Allow: /

# Allow other social media bots
User-agent: Twitterbot
Allow: /

User-agent: facebookexternalhit
Allow: /

User-agent: WhatsApp
Allow: /

# Sitemap location (if you have one)
# Sitemap: https://www.bugracetinkaya.com/sitemap.xml`;

  res.setHeader('Content-Type', 'text/plain');
  res.status(200).send(robotsTxt);
}
