import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export const runtime = "edge";

export const metadata: Metadata = {
  title: "Kurumsal | Felix Markets Online Hakkında",
  description:
    "Felix Markets Online, MWALI lisanslı online trading platformudur. Canlı piyasalarda güvenli ve hızlı işlem altyapısı sunar.",
  alternates: { canonical: "https://felixmarkets.online/hakkimizda" },
  openGraph: {
    title: "Kurumsal | Felix Markets Online",
    description: "MWALI lisanslı, güvenli online trading platformu. Canlı piyasalarda anında işlem.",
  },
};

export default function HakkimizdaPage() {
  return (
    <>
      {/* Breadcrumb hero — minimal, açık */}
      <section className="bg-gray-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-5 py-12 md:py-20">
          <p className="text-xs font-semibold text-emerald uppercase tracking-wider mb-3">Kurumsal</p>
          <h1 className="text-2xl md:text-4xl font-bold text-slate-dark max-w-xl">
            Canlı Piyasalara Güvenle Bağlanan Platform
          </h1>
          <p className="text-gray-500 text-sm md:text-base mt-4 max-w-lg leading-relaxed">
            Felix Markets Online, yatırımcılara gerçek zamanlı piyasa erişimi, düşük gecikme
            süreli emir altyapısı ve regüle güvenlik standartları sunar.
          </p>
        </div>
      </section>

      {/* Hikaye — 2 sütun asimetrik */}
      <section className="bg-white py-14 md:py-24">
        <div className="max-w-7xl mx-auto px-5">
          <div className="grid md:grid-cols-5 gap-12">
            <div className="md:col-span-3 space-y-5">
              <h2 className="text-xl md:text-2xl font-bold text-slate-dark">Kim Olduğumuz</h2>
              <p className="text-sm text-gray-500 leading-relaxed">
                Felix Markets, Comoros Birliği&apos;nde (Mwali Özerk Adası) HT00324040 kayıt
                numarasıyla tescil edilmiş, MWALI düzenleyici otoritesi tarafından regüle edilen
                bir online trading platformudur.
              </p>
              <p className="text-sm text-gray-500 leading-relaxed">
                Forex, emtia, endeks, hisse senedi ve kripto varlıklar dahil 1000&apos;den fazla
                enstrümanda işlem imkanı sunuyoruz. MetaTrader 5 altyapısı üzerinde milisaniye
                düzeyinde emir iletimi, 0.0 pip&apos;ten başlayan spreadler ve 1:400&apos;e varan
                kaldıraç oranlarıyla hizmet veriyoruz.
              </p>
              <p className="text-sm text-gray-500 leading-relaxed">
                Müşteri fonları ayrıştırılmış hesaplarda tutulur. 256-bit SSL şifreleme ve iki
                faktörlü kimlik doğrulama ile işlem güvenliği sağlanır. 7/24 destek ekibimiz
                yatırımcılarımızın her an yanındadır.
              </p>
            </div>
            <div className="md:col-span-2 space-y-4">
              {[
                { label: "Kayıt No", value: "HT00324040" },
                { label: "Regülatör", value: "MWALI" },
                { label: "Platform", value: "MetaTrader 5" },
                { label: "Enstrüman", value: "1000+" },
                { label: "Min. Spread", value: "0.0 pip" },
                { label: "Maks. Kaldıraç", value: "1:400" },
              ].map((item) => (
                <div key={item.label} className="flex justify-between items-center border-b border-gray-100 pb-3">
                  <span className="text-xs text-gray-400">{item.label}</span>
                  <span className="text-sm font-semibold text-slate-dark">{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Değerler — yatay 3 kart */}
      <section className="bg-gray-50 py-14 md:py-24">
        <div className="max-w-7xl mx-auto px-5">
          <p className="text-xs font-semibold text-emerald uppercase tracking-wider mb-2">Değerlerimiz</p>
          <h2 className="text-xl md:text-2xl font-bold text-slate-dark mb-10">Temel İlkelerimiz</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: "Şeffaflık",
                desc: "Tüm işlem koşulları, ücretler ve spread oranları açıkça belirtilir. Gizli maliyet yoktur.",
              },
              {
                title: "Güvenlik",
                desc: "Müşteri fonları ayrıştırılmış hesaplarda korunur. Gelişmiş şifreleme ve dolandırıcılık koruması aktiftir.",
              },
              {
                title: "Hız",
                desc: "Milisaniye düzeyinde emir iletimi. Sunucu altyapımız düşük gecikme süresi için optimize edilmiştir.",
              },
            ].map((v) => (
              <div key={v.title} className="bg-white rounded-xl p-6 border border-gray-100">
                <div className="w-2 h-2 rounded-full bg-emerald mb-4" />
                <h3 className="text-sm font-semibold text-slate-dark mb-2">{v.title}</h3>
                <p className="text-xs text-gray-400 leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-white py-14 md:py-20">
        <div className="max-w-7xl mx-auto px-5 text-center">
          <h2 className="text-xl md:text-2xl font-bold text-slate-dark mb-3">
            Platformumuzu Keşfedin
          </h2>
          <p className="text-sm text-gray-400 mb-6 max-w-md mx-auto">
            Felix Markets Online ile canlı piyasalarda güvenle işlem yapmaya başlayın.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href="https://felixmarketsglobal.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center h-10 px-5 text-sm font-medium text-white bg-emerald hover:bg-emerald-dark rounded-lg transition-colors"
            >
              Hesap Aç <ArrowUpRight className="ml-1.5 h-4 w-4" />
            </a>
            <Link
              href="/hizmetler"
              className="inline-flex items-center justify-center h-10 px-5 text-sm font-medium text-emerald border border-emerald/30 hover:bg-emerald/5 rounded-lg transition-colors"
            >
              Piyasaları İncele
            </Link>
          </div>
          <p className="text-[10px] text-gray-300 mt-8 max-w-lg mx-auto leading-relaxed">
            Risk Uyarısı: Kaldıraçlı ürünlerde işlem yapmak sermayeniz için yüksek risk taşır.
            Yatırdığınız tutardan fazlasını kaybedebilirsiniz.
          </p>
        </div>
      </section>
    </>
  );
}
