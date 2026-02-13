import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, ChevronRight } from "lucide-react";

export const runtime = "edge";

export const metadata: Metadata = {
  title: "Eğitim Merkezi | Trading Kavramları ve Terimler Sözlüğü",
  description:
    "Felix Markets Online eğitim merkezi. Pip, spread, kaldıraç, margin ve CFD gibi temel trading kavramlarını öğrenin.",
  alternates: { canonical: "https://felixmarkets.online/yatirim-rehberi" },
  openGraph: {
    title: "Eğitim Merkezi | Felix Markets Online",
    description: "Temel trading kavramlarını öğrenin. Pip, spread, kaldıraç ve daha fazlası.",
  },
};

const glossary = [
  { term: "Forex", def: "Döviz çiftlerinin alınıp satıldığı, günlük 6 trilyon dolarlık hacme sahip dünyanın en büyük finansal piyasası. Hafta içi 24 saat açıktır." },
  { term: "Pip", def: "Döviz çiftlerindeki en küçük fiyat değişim birimi. Çoğu çiftte virgülden sonraki 4. basamaktaki hareketi ifade eder." },
  { term: "Spread", def: "Alış ve satış fiyatı arasındaki fark. Düşük spread = düşük işlem maliyeti. Felix Markets Online 0.0 pip'ten başlayan spreadler sunar." },
  { term: "Lot", def: "İşlem büyüklüğü birimi. 1 standart lot = 100.000 birim. Mini (10K), mikro (1K) ve nano (100) lot seçenekleri mevcuttur." },
  { term: "Kaldıraç", def: "Sermayenin katları kadar işlem yapma imkanı. 1:400 kaldıraçla 250$ ile 100.000$ pozisyon açılabilir. Kar ve zararı eşit oranda büyütür." },
  { term: "Margin", def: "Kaldıraçlı pozisyon için gereken minimum teminat. Margin call, teminatın kritik seviyeye düşmesi durumunda yapılan uyarıdır." },
  { term: "Stop Loss", def: "Zararı sınırlamak için belirlenen otomatik kapanış emri. Risk yönetiminin en temel aracıdır." },
  { term: "Take Profit", def: "Kar hedefine ulaşıldığında pozisyonu otomatik kapatan emir. Belirlenen seviyede işlem sonlanır." },
  { term: "CFD", def: "Fark kontratları — varlığa sahip olmadan fiyat hareketlerinden kar elde etmeyi sağlayan türev ürünler." },
  { term: "Teknik Analiz", def: "Geçmiş fiyat ve hacim verilerini kullanarak gelecek fiyat hareketlerini tahmin etme yöntemi. Grafik formasyonları ve indikatörler kullanılır." },
  { term: "Temel Analiz", def: "Ekonomik veriler, merkez bankası kararları ve şirket bilançolarını inceleyerek varlık değerlemesi yapan analiz yöntemi." },
  { term: "Volatilite", def: "Fiyat dalgalanma derecesi. Yüksek volatilite = büyük fiyat hareketleri. Hem fırsat hem risk barındırır." },
  { term: "Likidite", def: "Bir varlığın fiyatı etkilemeden hızlıca alınıp satılabilme kapasitesi. Forex yüksek likiditesiyle bilinir." },
  { term: "Boğa Piyasası", def: "Fiyatların genel yükseliş trendinde olduğu piyasa koşulları. Alım yönlü pozisyonlar ağırlıktadır." },
  { term: "Ayı Piyasası", def: "Fiyatların genel düşüş trendinde olduğu piyasa koşulları. Satış baskısı hakimdir." },
];

export default function YatirimRehberiPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gray-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-5 py-12 md:py-20">
          <p className="text-xs font-semibold text-emerald uppercase tracking-wider mb-3">Eğitim Merkezi</p>
          <h1 className="text-2xl md:text-4xl font-bold text-slate-dark max-w-lg">
            Trading Kavramları Sözlüğü
          </h1>
          <p className="text-gray-500 text-sm md:text-base mt-4 max-w-lg leading-relaxed">
            Online trading dünyasına adım atmadan önce bilmeniz gereken temel terimler ve kavramlar.
          </p>
        </div>
      </section>

      {/* Sözlük — tablo formatı */}
      <section className="bg-white py-14 md:py-24">
        <div className="max-w-4xl mx-auto px-5">
          <div className="space-y-0">
            {glossary.map((item, i) => (
              <div
                key={item.term}
                className={`grid md:grid-cols-4 gap-4 py-5 ${i < glossary.length - 1 ? "border-b border-gray-100" : ""}`}
              >
                <div className="md:col-span-1">
                  <span className="text-sm font-semibold text-slate-dark">{item.term}</span>
                </div>
                <div className="md:col-span-3">
                  <p className="text-xs text-gray-500 leading-relaxed">{item.def}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-emerald">
        <div className="max-w-7xl mx-auto px-5 py-14 md:py-20 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">
            Öğrendiklerinizi Uygulamaya Geçirin
          </h2>
          <p className="text-emerald-50 text-sm mb-6 max-w-md mx-auto">
            Felix Markets Online ile canlı piyasalarda işlem yapmaya başlayın.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href="https://felixmarketsglobal.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center h-10 px-6 text-sm font-medium text-emerald bg-white hover:bg-gray-50 rounded-lg transition-colors"
            >
              Hesap Aç <ArrowUpRight className="ml-1.5 h-4 w-4" />
            </a>
            <Link
              href="/blog"
              className="inline-flex items-center justify-center h-10 px-6 text-sm font-medium text-white border border-white/30 hover:bg-white/10 rounded-lg transition-colors"
            >
              Gündem Yazıları <ChevronRight className="ml-1 h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
