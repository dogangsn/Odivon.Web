import Link from '@/components/plain-link';
import { ArrowRight, ArrowUpRight, Rss } from 'lucide-react';
import { blogPosts } from '@/lib/blog-posts';
import { pageMeta } from '@/lib/page-meta';
import { formatBlogDate } from '@/lib/blog-date';
import { products } from '@/lib/products';
import { site } from '@/lib/site';

const blogLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Blog',
      '@id': `${site.url}/blog#blog`,
      name: 'Odivon Blog',
      url: `${site.url}/blog`,
      description: pageMeta['/blog'].tr.description,
      inLanguage: 'tr-TR',
      publisher: { '@id': `${site.url}/#organization` },
      blogPost: blogPosts.map(post => ({
        '@type': 'BlogPosting',
        headline: post.title,
        description: post.description,
        url: `${site.url}/blog/${post.slug}`,
        datePublished: post.published,
        dateModified: post.updated,
      })),
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Ana sayfa', item: `${site.url}/` },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: `${site.url}/blog` },
      ],
    },
  ],
};

const productName = (id: string) => products.find(p => p.id === id)?.name ?? id;

export default function BlogIndexPage() {
  const categories = [...new Set(blogPosts.map(post => post.category))];
  return <main id="main" className="blog-page wrap" lang="tr">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(blogLd).replace(/</g, '\\u003c') }} />
    <nav className="portfolio-breadcrumb" aria-label="Breadcrumb"><Link href="/">Ana sayfa</Link><ArrowRight size={14} /><span aria-current="page">Blog</span></nav>
    <header className="legal-hero blog-hero">
      <span className="section-label">ODIVON / BLOG</span>
      <h1>İşletmenizi büyüten yazılım rehberleri</h1>
      <p>Kuaförden veteriner kliniğine, rent a car firmasından yangın güvenliği servisine kadar; doğru yazılımı seçmek, süreçleri dijitale taşımak ve günlük işleri hızlandırmak için sade ve uygulanabilir rehberler.</p>
      <div className="blog-topics" aria-label="Konular">{categories.map(category => <span key={category}>{category}</span>)}<Link href="/rss.xml" className="blog-rss"><Rss size={14} />RSS</Link></div>
    </header>
    <section className="blog-grid" aria-label="Yazılar">
      {blogPosts.map(post => <article key={post.slug} className="blog-card">
        <div className="blog-card-meta"><span>{post.category}</span><time dateTime={post.published}>{formatBlogDate(post.published)}</time></div>
        <h2><Link href={`/blog/${post.slug}`}>{post.title}</Link></h2>
        <p>{post.description}</p>
        <div className="blog-card-foot"><span>{post.readingMinutes} dk okuma · {post.products.map(productName).join(', ')}</span><Link href={`/blog/${post.slug}`} aria-label={`${post.title} yazısını oku`}>Oku<ArrowUpRight size={16} /></Link></div>
      </article>)}
    </section>
    <section className="blog-cta">
      <div><span className="section-label">ODIVON ÜRÜNLERİ</span><h2>Okudunuz, şimdi deneyin.</h2><p>Yazılarda bahsettiğimiz tüm ürünlerin canlı demosu açık. Sektörünüze uygun olanı seçin, kendi akışınızı deneyin.</p></div>
      <Link className="button" href="/urunler">Ürünleri incele<ArrowUpRight size={18} /></Link>
    </section>
  </main>;
}
