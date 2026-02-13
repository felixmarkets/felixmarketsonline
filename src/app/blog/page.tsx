import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

export const runtime = "edge";

export const metadata: Metadata = {
  title: "Gündem | Piyasa Haberleri ve Analizler",
  description:
    "Felix Markets Online gündem sayfası. Piyasa haberleri, trading stratejileri ve güncel finans analizleri.",
  alternates: { canonical: "https://felixmarkets.online/blog" },
};

interface BlogPost {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  cover_image: string | null;
  created_at: string;
}

async function getPosts(): Promise<BlogPost[]> {
  try {
    const { getRequestContext } = await import("@cloudflare/next-on-pages");
    const { env } = getRequestContext();
    const db = env.DB;
    const result = await db
      .prepare(
        "SELECT id, title, slug, excerpt, cover_image, created_at FROM posts WHERE published = 1 ORDER BY created_at DESC"
      )
      .all<BlogPost>();
    return result.results || [];
  } catch {
    return [];
  }
}

export default async function BlogPage() {
  const posts = await getPosts();

  return (
    <>
      {/* Hero */}
      <section className="bg-gray-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-5 py-12 md:py-20">
          <p className="text-xs font-semibold text-emerald uppercase tracking-wider mb-3">Gündem</p>
          <h1 className="text-2xl md:text-4xl font-bold text-slate-dark max-w-lg">
            Piyasa Haberleri ve Analizler
          </h1>
          <p className="text-gray-500 text-sm md:text-base mt-4 max-w-lg leading-relaxed">
            Trading stratejileri, piyasa yorumları ve güncel finans haberleri.
          </p>
        </div>
      </section>

      {/* Blog List */}
      <section className="bg-white py-14 md:py-24">
        <div className="max-w-7xl mx-auto px-5">
          {posts.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-lg font-semibold text-slate-dark mb-2">Henüz içerik yok</p>
              <p className="text-sm text-gray-400">
                Yakında piyasa haberleri ve trading analizleri paylaşacağız.
              </p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {posts.map((post) => (
                <Link key={post.id} href={`/blog/${post.slug}`} className="group">
                  <div className="border border-gray-100 rounded-xl overflow-hidden hover:border-emerald/30 transition-all">
                    {post.cover_image && (
                      <div className="aspect-video overflow-hidden">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={post.cover_image}
                          alt={post.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                    )}
                    <div className="p-5">
                      <time className="text-[10px] text-gray-400" dateTime={post.created_at}>
                        {new Date(post.created_at).toLocaleDateString("tr-TR", {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
                      </time>
                      <h2 className="text-sm font-semibold text-slate-dark mt-1.5 mb-2 line-clamp-2 group-hover:text-emerald transition-colors">
                        {post.title}
                      </h2>
                      <p className="text-xs text-gray-400 line-clamp-2">{post.excerpt}</p>
                      <span className="inline-flex items-center text-[11px] font-medium text-emerald mt-3">
                        Oku <ChevronRight className="h-3 w-3 ml-0.5" />
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
