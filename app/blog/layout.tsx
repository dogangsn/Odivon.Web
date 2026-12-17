import type { Metadata } from 'next';
import { pageMeta } from '@/lib/page-meta';

const blogMeta = pageMeta['/blog'].tr;

export const metadata: Metadata = {
  title: blogMeta.title,
  description: blogMeta.description,
  alternates: { canonical: '/blog', types: { 'application/rss+xml': '/rss.xml' } },
  openGraph: { url: '/blog', title: blogMeta.title, description: blogMeta.description, images: ['/og-image.jpg'] },
  twitter: { title: blogMeta.title, description: blogMeta.description, images: ['/og-image.jpg'] },
};

export default function BlogLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
