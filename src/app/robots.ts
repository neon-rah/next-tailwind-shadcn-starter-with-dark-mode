import { MetadataRoute } from 'next'
 
export default function robots(): MetadataRoute.Robots {
  const url = process.env.NEXT_PUBLIC_APP_URL || 'https://next-tailwind-shadcn-starter.vercel.app';

  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/'], // Bloquer l'indexation de l'API ou des pages privées s'il y en a
    },
    sitemap: `${url}/sitemap.xml`,
  }
}
