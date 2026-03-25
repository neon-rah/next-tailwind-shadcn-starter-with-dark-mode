import { MetadataRoute } from 'next'
 
export default function sitemap(): MetadataRoute.Sitemap {
  const url = process.env.NEXT_PUBLIC_APP_URL || 'https://next-tailwind-shadcn-starter.vercel.app';

  return [
    {
      url: `${url}`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1, // Page d'accueil, priorité maximum
    },
    {
      url: `${url}/docs`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    // Ajoutez ici des pages dynamiques si nécessaire
  ]
}
