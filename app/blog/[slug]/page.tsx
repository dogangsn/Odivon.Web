import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from '@/components/plain-link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { BlogText, plainText } from '@/components/blog-text';
import { blogContent } from '@/lib/blog-content';
import { formatBlogDate } from '@/lib/blog-date';
import { blogPost, blogPosts } from '@/lib/blog-posts';
import { productKeywords } from '@/lib/product-seo';
import { products } from '@/lib/products';
import { site } from '@/lib/site';

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return blogPosts.map(post => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const post = blogPost((await params).slug);
  if (!post) return {};
  const path = `/blog/${post.slug}`;
  const title = `${post.title} | Odivon Blog`;
  return {
    title,
    description: post.description,
    keywords: post.keywords,
    alternates: { canonical: path },
    openGraph: { type: 'article', url: path, title, description: post.description, images: ['/og-image.jpg'], publishedTime: post.published, modifiedTime: post.updated, section: post.category, tags: post.keywords },
    twitter: { title, description: post.description, images: ['/og-image.jpg'] },
  };
}

export default async function BlogPostPage({ params }: Params) {
  const post = blogPost((await params).slug);
  const body = post && blogContent[post.slug];
  if (!post || !body) notFound();
  const url = `${site.url}/blog/${post.slug}`;
  const related = post.products.map(id => products.find(p => p.id === id)).filter(p => p !== undefined);
  // Related posts first (shared product, category or keyword), then newest.
  const score = (p: typeof post) => p.products.filter(id => post.products.includes(id)).length * 3 + (p.category === post.category ? 2 : 0) + p.keywords.filter(k => post.keywords.includes(k)).length;
  const more = blogPosts.filter(p => p.slug !== post.slug).map((p, i) => ({ p, i, s: score(p) })).sort((a, b) => b.s - a.s || a.i - b.i).slice(0, 3).map(x => x.p);
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        '@id': `${url}#article`,
        headline: post.title,
        description: post.description,
        url,
        mainEntityOfPage: url,
        image: `${site.url}/og-image.jpg`,
        datePublished: post.published,
        dateModified: post.updated,
        inLanguage: 'tr-TR',
        articleSection: post.category,
        keywords: post.keywords.join(', '),
        author: { '@id': `${site.url}/#organization` },
        publisher: { '@id': `${site.url}/#organization` },
        isPartOf: { '@id': `${site.url}/blog#blog` },
        about: related.map(p => ({ '@type': 'SoftwareApplication', name: p.name, url: `${site.url}/urunler/${p.id}`, applicationCategory: 'BusinessApplication', operatingSystem: 'Web' })),
      },
      {
        '@type': 'FAQPage',
        mainEntity: body.faq.map(item => ({ '@type': 'Question', name: item.q, acceptedAnswer: { '@type': 'Answer', text: plainText(item.a) } })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Ana sayfa', item: `${site.url}/` },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: `${site.url}/blog` },
          { '@type': 'ListItem', position: 3, name: post.title, item: url },
        ],
      },
    ],
  };
  return <main id="main" className="legal-page blog-post wrap" lang="tr">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
    <nav className="portfolio-breadcrumb" aria-label="Breadcrumb"><Link href="/">Ana sayfa</Link><ArrowRight size={14} /><Link href="/blog">Blog</Link><ArrowRight size={14} /><span aria-current="page">{post.category}</span></nav>
    <header className="legal-hero">
      <span className="section-label">{post.category.toLocaleUpperCase('tr')}</span>
      <h1>{post.title}</h1>
      <p>{body.intro}</p>
      <small><time dateTime={post.published}>{formatBlogDate(post.published)}</time>{post.updated !== post.published && <> · Güncellendi: <time dateTime={post.updated}>{formatBlogDate(post.updated)}</time></>} · {post.readingMinutes} dk okuma · Odivon</small>
    </header>
    <div className="legal-layout">
      <aside className="legal-toc">
        <nav aria-label="İçindekiler">
          <ol>{body.sections.map(section => <li key={section.id}><Link href={`#${section.id}`}>{section.title}</Link></li>)}<li><Link href="#sss">Sık sorulan sorular</Link></li></ol>
        </nav>
        {related.map(p => <Link key={p.id} className="blog-side-product" href={`/urunler/${p.id}`}><span>İLGİLİ ÜRÜN</span><strong>{p.name}</strong><small>{productKeywords[p.id]?.tr ?? p.category.tr}</small><em>Ürünü incele<ArrowUpRight size={15} /></em></Link>)}
      </aside>
      <article className="legal-body blog-body">
        {body.sections.map(section => <section key={section.id} id={section.id}>
          <h2>{section.title}</h2>
          {section.blocks.map((block, i) => typeof block === 'string'
            ? <p key={i}><BlogText text={block} /></p>
            : <ul key={i}>{block.map(item => <li key={item}><BlogText text={item} /></li>)}</ul>)}
        </section>)}
        <section id="sss" className="blog-faq">
          <h2>Sık sorulan sorular</h2>
          {body.faq.map(item => <details key={item.q}><summary>{item.q}</summary><p><BlogText text={item.a} /></p></details>)}
        </section>
        <ul className="blog-tags" aria-label="Etiketler">{post.keywords.map(k => <li key={k}>#{k.toLocaleLowerCase('tr').replace(/\s+/g, '')}</li>)}</ul>
        <div className="blog-cta blog-cta-inline">
          <div><h2>{related.length === 1 ? `${related[0].name} ile hemen deneyin` : 'İlgili Odivon ürünlerini deneyin'}</h2><p>Canlı demoyu açın, kendi iş akışınızı birkaç dakikada deneyin. Sorularınız için bize {site.phone} numarasından ya da {site.email} adresinden ulaşabilirsiniz.</p></div>
          <div className="blog-cta-actions">{related.map(p => <Link key={p.id} className="button" href={`/urunler/${p.id}`}>{p.name}<ArrowUpRight size={18} /></Link>)}</div>
        </div>
      </article>
    </div>
    <section className="blog-more" aria-labelledby="more-title">
      <div className="home-products-heading"><h2 id="more-title">Diğer yazılar</h2><Link className="text-link" href="/blog">Tüm yazılar<ArrowUpRight size={18} /></Link></div>
      <div className="blog-grid">{more.map(p => <article key={p.slug} className="blog-card"><div className="blog-card-meta"><span>{p.category}</span><time dateTime={p.published}>{formatBlogDate(p.published)}</time></div><h3><Link href={`/blog/${p.slug}`}>{p.title}</Link></h3><p>{p.description}</p></article>)}</div>
    </section>
  </main>;
}
