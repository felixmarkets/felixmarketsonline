import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export const runtime = "edge";

export const metadata: Metadata = {
  title: "Piyasalar | Forex, Emtia, Endeks, Hisse ve Kripto İşlemleri",
  description:
    "Felix Markets Online ile forex, emtia, endeks, hisse ve kripto piyasalarında canlı işlem yapın. 1000+ enstrüman, düşük spread.",
  alternates: { canonical: "https://felixmarkets.online/hizmetler" },
  openGraph: {
    title: "Piyasalar | Felix Markets Online",
    description: "Canlı piyasalarda 1000+ enstrümanda işlem. Forex, emtia, endeks, hisse ve kripto.",
  },
};

const markets = [
  {
    id: "forex",
    name: "Forex",
    tagline: "Döviz Piyasası",
    desc: "Majör, minör ve egzotik döviz çiftlerinde düşük spread ve komisyonsuz işlem. Günlük 6 trilyon dolarlık hacme sahip dünyanın en likit piyasasında işlem yapın.",
    specs: [
      { k: "Çift Sayısı", v: "60+" },
      { k: "Min. Spread", v: "0.0 pip" },
      { k: "Kaldıraç", v: "1:400" },
      { k: "Komisyon", v: "Sıfır" },
    ],
  },
  {
    id: "metaller",
    name: "Metaller",
    tagline: "Değerli & Endüstriyel",
    desc: "Altın, gümüş, platin, paladyum ve bakır CFD işlemleri. Enflasyon koruması ve portföy çeşitlendirmesi için ideal varlık sınıfı.",
    specs: [
      { k: "Varlık", v: "10+" },
      { k: "Altın Spread", v: "0.2 pip" },
      { k: "Kaldıraç", v: "1:200" },
      { k: "İşlem", v: "7/24" },
    ],
  },
  {
    id: "endeksler",
    name: "Endeksler",
    tagline: "Global Borsa Endeksleri",
    desc: "S&P 500, Dow Jones, NASDAQ, DAX 30, FTSE 100 ve Nikkei 225 dahil 20+ global endekste işlem yapın. Tek pozisyonla tüm piyasayı takip edin.",
    specs: [
      { k: "Endeks", v: "20+" },
      { k: "Min. Spread", v: "0.4 pip" },
      { k: "Kaldıraç", v: "1:100" },
      { k: "Piyasa", v: "ABD, AB, Asya" },
    ],
  },
  {
    id: "emtia",
    name: "Emtialar",
    tagline: "Enerji & Tarım",
    desc: "Ham petrol, doğalgaz, buğday, pamuk ve daha fazlası. Enerji ve tarımsal emtia piyasalarındaki fırsatlardan yararlanın.",
    specs: [
      { k: "Emtia", v: "15+" },
      { k: "Petrol Spread", v: "0.03" },
      { k: "Kaldıraç", v: "1:100" },
      { k: "Fiyatlama", v: "Anlık" },
    ],
  },
  {
    id: "hisse",
    name: "Hisse Senetleri",
    tagline: "Global Şirketler",
    desc: "Apple, Tesla, Amazon, Google dahil 500+ global şirket hissesinde CFD işlemleri. Dünyanın en büyük şirketlerine tek tıkla yatırım yapın.",
    specs: [
      { k: "Hisse", v: "500+" },
      { k: "Komisyon", v: "Düşük" },
      { k: "Kaldıraç", v: "1:20" },
      { k: "Piyasa", v: "ABD, AB" },
    ],
  },
  {
    id: "kripto",
    name: "Kripto Varlıklar",
    tagline: "Dijital Ekonomi",
    desc: "Bitcoin, Ethereum, Solana ve 30+ kripto varlıkta 7/24 işlem. Kripto piyasasının volatilitesinden yararlanın.",
    specs: [
      { k: "Coin", v: "30+" },
      { k: "İşlem", v: "7/24" },
      { k: "Kaldıraç", v: "1:10" },
      { k: "Min. İşlem", v: "$10" },
    ],
  },
];

export default function HizmetlerPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gray-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-5 py-12 md:py-20">
          <p className="text-xs font-semibold text-emerald uppercase tracking-wider mb-3">Piyasalar</p>
          <h1 className="text-2xl md:text-4xl font-bold text-slate-dark max-w-lg">
            6 Varlık Sınıfı, 1000+ Enstrüman
          </h1>
          <p className="text-gray-500 text-sm md:text-base mt-4 max-w-lg leading-relaxed">
            Tek platformdan forex, emtia, endeks, hisse ve kripto piyasalarına erişin.
            Gerçek zamanlı fiyat akışı ve düşük gecikme süreli emir iletimi.
          </p>
        </div>
      </section>

      {/* Piyasa kartları — dikey liste */}
      <section className="bg-white py-14 md:py-24">
        <div className="max-w-7xl mx-auto px-5 space-y-6">
          {markets.map((m) => (
            <div
              key={m.id}
              id={m.id}
              className="scroll-mt-20 border border-gray-100 rounded-xl p-6 md:p-8 hover:border-emerald/30 transition-colors"
            >
              <div className="grid md:grid-cols-3 gap-6">
                <div className="md:col-span-2">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-lg font-bold text-slate-dark">{m.name}</span>
                    <span className="text-[10px] font-medium text-emerald bg-emerald/5 border border-emerald/20 rounded-full px-2 py-0.5">
                      {m.tagline}
                    </span>
                  </div>
                  <p className="text-sm text-gray-500 leading-relaxed">{m.desc}</p>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {m.specs.map((s) => (
                    <div key={s.k} className="bg-gray-50 rounded-lg p-3 text-center">
                      <p className="text-xs text-gray-400">{s.k}</p>
                      <p className="text-sm font-semibold text-slate-dark mt-0.5">{s.v}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-emerald">
        <div className="max-w-7xl mx-auto px-5 py-14 md:py-20 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">
            Tüm Piyasalara Tek Platformdan Erişin
          </h2>
          <p className="text-emerald-50 text-sm mb-6 max-w-md mx-auto">
            Felix Markets Online ile canlı piyasalarda anında işlem yapmaya başlayın.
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
              href="/iletisim"
              className="inline-flex items-center justify-center h-10 px-6 text-sm font-medium text-white border border-white/30 hover:bg-white/10 rounded-lg transition-colors"
            >
              Destek Al
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
