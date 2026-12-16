import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ProductPresentation } from '@/components/product-presentation';
import { productKeywords } from '@/lib/product-seo';
import { products } from '@/lib/products';

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return products.map(product => ({ slug: product.id }));
}

const find = (slug: string) => products.find(product => product.id === slug);

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const product = find((await params).slug);
  if (!product) return {};
  const keyword = productKeywords[product.id]?.tr ?? product.category.tr;
  const title = `${product.name} ürün sunumu: ${keyword} | Odivon`;
  const description = `${product.name} demo ve satış sunumu. ${product.description.tr}`.slice(0, 300);
  const path = `/urunler/${product.id}/sunum`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: 'website', url: path, title, description, images: ['/og-image.jpg'] },
    twitter: { title, description, images: ['/og-image.jpg'] },
  };
}

export default async function ProductPresentationPage({ params }: Params) {
  const product = find((await params).slug);
  if (!product) notFound();
  return <ProductPresentation id={product.id} />;
}
