import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Link from "next/link";

export const runtime = "edge";

interface BlogPost {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  cover_image: string | null;
  meta_title: string | null;
  meta_description: string | null;
  created_at: string;
}

async function getPost(slug: string): Promise<BlogPost | null> {
  try {
    const { getRequestContext } = await import("@cloudflare/next-on-pages");
    const { env } = getRequestContext();
    const db = env.DB;
    const result = await db
      .prepare("SELECT * FROM posts WHERE slug = ? AND published = 1")
      .bind(slug)
      .first<BlogPost>();
    return result || null;
  } catch {
    return null;
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);

  if (!post) {
    return { title: "Yazı Bulunamadı" };
  }

  return {
    title: post.meta_title || post.title,
    description: post.meta_description || post.excerpt,
    openGraph: {
      title: post.meta_title || post.title,
      description: post.meta_description || post.excerpt,
      type: "article",
      publishedTime: post.created_at,
      images: post.cover_image ? [{ url: post.cover_image }] : [],
    },
    alternates: {
      canonical: `https://felixmarkets.online/blog/${post.slug}`,
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPost(slug);

  if (!post) {
    notFound();
  }

  return (
    <>
      {/* Üst bar */}
      <section className="bg-gray-50 border-b border-gray-100">
        <div className="max-w-4xl mx-auto px-5 py-10 md:py-16">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald hover:underline mb-5"
          >
            <ArrowLeft className="h-3 w-3" />
            Gündem
          </Link>
          <time className="block text-[10px] text-gray-400 mb-2" dateTime={post.created_at}>
            {new Date(post.created_at).toLocaleDateString("tr-TR", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </time>
          <h1 className="text-2xl md:text-4xl font-bold text-slate-dark leading-tight">
            {post.title}
          </h1>
        </div>
      </section>

      {/* İçerik */}
      <section className="bg-white py-12 md:py-20">
        <div className="max-w-4xl mx-auto px-5">
          {post.cover_image && (
            <div className="aspect-video overflow-hidden rounded-xl mb-10">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={post.cover_image}
                alt={post.title}
                className="w-full h-full object-cover"
              />
            </div>
          )}
          <article
            className="prose prose-sm max-w-none prose-headings:text-slate-dark prose-a:text-emerald hover:prose-a:text-emerald-dark prose-p:text-gray-500 prose-p:leading-relaxed"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />
        </div>
      </section>

      {/* CTA */}
      <section className="bg-emerald">
        <div className="max-w-7xl mx-auto px-5 py-12 text-center">
          <h2 className="text-xl md:text-2xl font-bold text-white mb-3">
            Canlı Piyasalarda İşlem Yapmaya Başlayın
          </h2>
          <p className="text-emerald-50 text-sm mb-5 max-w-md mx-auto">
            Felix Markets Online ile 1000+ enstrümanda anında işlem.
          </p>
          <a
            href="https://felixmarketsglobal.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center h-10 px-6 text-sm font-medium text-emerald bg-white hover:bg-gray-50 rounded-lg transition-colors"
          >
            Hesap Aç <ArrowUpRight className="ml-1.5 h-4 w-4" />
          </a>
        </div>
      </section>
    </>
  );
}
