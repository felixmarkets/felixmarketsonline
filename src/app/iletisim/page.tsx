import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

export const runtime = "edge";

export const metadata: Metadata = {
  title: "Destek | Felix Markets Online İletişim",
  description:
    "Felix Markets Online destek merkezi. Canlı destek, online form ve 7/24 yardım hizmeti.",
  alternates: { canonical: "https://felixmarkets.online/iletisim" },
  openGraph: {
    title: "Destek | Felix Markets Online",
    description: "7/24 destek ekibimizle iletişime geçin. Canlı destek ve online form.",
  },
};

export default function IletisimPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gray-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-5 py-12 md:py-20">
          <p className="text-xs font-semibold text-emerald uppercase tracking-wider mb-3">Destek</p>
          <h1 className="text-2xl md:text-4xl font-bold text-slate-dark max-w-lg">
            Size Nasıl Yardımcı Olabiliriz?
          </h1>
          <p className="text-gray-500 text-sm md:text-base mt-4 max-w-lg leading-relaxed">
            Hesap açma, teknik sorunlar veya genel sorularınız için destek ekibimize ulaşın.
          </p>
        </div>
      </section>

      {/* İletişim kartları — 3 sütun */}
      <section className="bg-white py-14 md:py-24">
        <div className="max-w-7xl mx-auto px-5">
          <div className="grid md:grid-cols-3 gap-6 mb-16">
            {[
              {
                title: "Canlı Destek",
                value: "7/24 Aktif",
                desc: "Platform üzerinden canlı destek ile anında yardım alın.",
              },
              {
                title: "Destek Talebi",
                value: "Online Form",
                desc: "Hesap işlemleri ve teknik konular için destek talebi oluşturun.",
              },
              {
                title: "Çalışma Saatleri",
                value: "Haftanın 7 Günü",
                desc: "Destek ekibimiz hafta içi ve hafta sonu kesintisiz hizmet verir.",
              },
            ].map((c) => (
              <div key={c.title} className="border border-gray-100 rounded-xl p-6">
                <p className="text-xs text-gray-400 mb-1">{c.title}</p>
                <p className="text-sm font-semibold text-slate-dark mb-3">{c.value}</p>
                <p className="text-xs text-gray-400 leading-relaxed">{c.desc}</p>
              </div>
            ))}
          </div>

          {/* SSS */}
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-emerald uppercase tracking-wider mb-2">Sıkça Sorulan</p>
            <h2 className="text-xl md:text-2xl font-bold text-slate-dark mb-8">Hızlı Yanıtlar</h2>
            <div className="space-y-4">
              {[
                {
                  q: "Hesap açmak ne kadar sürer?",
                  a: "Online kayıt formu birkaç dakikada tamamlanır. Kimlik doğrulaması sonrası hesabınız aynı gün aktif olur.",
                },
                {
                  q: "Minimum yatırım tutarı nedir?",
                  a: "Minimum 100$ ile hesabınızı aktif edebilir ve 1000+ enstrümanda işlem yapmaya başlayabilirsiniz.",
                },
                {
                  q: "Hangi platformları destekliyorsunuz?",
                  a: "MetaTrader 5 platformunu masaüstü (Windows, macOS) ve mobil (iOS, Android) cihazlarda destekliyoruz.",
                },
                {
                  q: "Para çekme işlemi ne kadar sürer?",
                  a: "Para çekme talepleri genellikle 1-3 iş günü içinde işleme alınır. Banka havalesi ve kart seçenekleri mevcuttur.",
                },
              ].map((faq) => (
                <div key={faq.q} className="border-b border-gray-100 pb-4">
                  <p className="text-sm font-medium text-slate-dark mb-1">{faq.q}</p>
                  <p className="text-xs text-gray-400 leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Alt bağlantılar */}
      <section className="bg-gray-50 py-10">
        <div className="max-w-7xl mx-auto px-5">
          <div className="flex flex-wrap gap-4">
            <Link href="/hakkimizda" className="inline-flex items-center text-xs font-medium text-emerald hover:underline">
              Kurumsal Bilgiler <ChevronRight className="h-3 w-3 ml-0.5" />
            </Link>
            <Link href="/hizmetler" className="inline-flex items-center text-xs font-medium text-emerald hover:underline">
              Piyasalar <ChevronRight className="h-3 w-3 ml-0.5" />
            </Link>
            <Link href="/yatirim-rehberi" className="inline-flex items-center text-xs font-medium text-emerald hover:underline">
              Eğitim Merkezi <ChevronRight className="h-3 w-3 ml-0.5" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
