import {
  Activity,
  Zap,
  Shield,
  BarChart2,
  ArrowUpRight,
  Clock,
  Globe2,
  Wifi,
  Lock,
  ChevronRight,
} from "lucide-react";
import Link from "next/link";

export const runtime = "edge";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Felix Markets Online",
  description:
    "Felix Markets Online ile canlı piyasalarda anında işlem yapın. Gerçek zamanlı kotasyonlar ve hızlı emir.",
  url: "https://felixmarkets.online",
  publisher: {
    "@type": "Organization",
    name: "Felix Markets",
    logo: {
      "@type": "ImageObject",
      url: "https://felixmarkets.online/icon-512x512.png",
    },
  },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero — açık arka plan, sol hizalı, minimal */}
      <section className="bg-gradient-to-b from-emerald-50 to-white">
        <div className="max-w-7xl mx-auto px-5 py-16 md:py-28">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-1.5 bg-emerald/5 border border-emerald/20 rounded-full px-3 py-1 text-xs font-medium text-emerald">
                <Wifi className="h-3 w-3" />
                Canlı Piyasa Bağlantısı
              </div>
              <h1 className="text-3xl md:text-5xl font-bold leading-[1.15] text-slate-dark">
                Piyasalar Açıkken
                <br />
                <span className="text-emerald">Anında İşlem Yapın</span>
              </h1>
              <p className="text-gray-500 text-base md:text-lg max-w-md leading-relaxed">
                Gerçek zamanlı fiyat akışı, milisaniye emir iletimi ve 1000+ enstrümana
                tek tıkla erişim. Felix Markets Online ile trading deneyiminizi yükseltin.
              </p>
              <div className="flex items-center gap-3 pt-2">
                <a
                  href="https://felixmarketsglobal.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center h-10 px-5 text-sm font-medium text-white bg-emerald hover:bg-emerald-dark rounded-lg transition-colors"
                >
                  Hemen Başla
                  <ArrowUpRight className="ml-1.5 h-4 w-4" />
                </a>
                <Link
                  href="/hizmetler"
                  className="inline-flex items-center h-10 px-5 text-sm font-medium text-emerald-dark border border-emerald/30 hover:bg-emerald/5 rounded-lg transition-colors"
                >
                  Piyasaları Gör
                </Link>
              </div>
            </div>

            {/* Sağ taraf — canlı veri kartları */}
            <div className="space-y-3">
              {[
                { pair: "EUR/USD", price: "1.0847", change: "+0.12%", up: true },
                { pair: "XAU/USD", price: "2,341.50", change: "+0.85%", up: true },
                { pair: "BTC/USD", price: "97,245", change: "-1.23%", up: false },
                { pair: "US30", price: "42,156", change: "+0.34%", up: true },
              ].map((item) => (
                <div
                  key={item.pair}
                  className="flex items-center justify-between bg-white border border-gray-100 rounded-lg px-4 py-3 shadow-sm"
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-2 h-2 rounded-full ${item.up ? "bg-emerald" : "bg-red-400"}`} />
                    <span className="text-sm font-semibold text-slate-dark">{item.pair}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-sm font-mono text-gray-700">{item.price}</span>
                    <span className={`ml-3 text-xs font-medium ${item.up ? "text-emerald" : "text-red-400"}`}>
                      {item.change}
                    </span>
                  </div>
                </div>
              ))}
              <p className="text-[10px] text-gray-300 text-center pt-1">
                * Gösterge fiyatları, gerçek zamanlı değildir
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Rakamlar — yatay bar */}
      <section className="border-y border-gray-100 bg-white">
        <div className="max-w-7xl mx-auto px-5 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { val: "1000+", lbl: "Enstrüman" },
              { val: "<50ms", lbl: "Emir Hızı" },
              { val: "1:400", lbl: "Maks. Kaldıraç" },
              { val: "0.0", lbl: "Pip Spread" },
            ].map((s) => (
              <div key={s.lbl} className="text-center">
                <p className="text-2xl md:text-3xl font-bold text-emerald">{s.val}</p>
                <p className="text-xs text-gray-400 mt-1">{s.lbl}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Neden FM Online — 3 sütun, ikon + metin */}
      <section className="bg-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-5">
          <div className="max-w-lg mb-12">
            <p className="text-xs font-semibold text-emerald uppercase tracking-wider mb-2">Avantajlar</p>
            <h2 className="text-2xl md:text-3xl font-bold text-slate-dark">
              Online İşlem İçin Doğru Adres
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Zap,
                title: "Anlık Emir İletimi",
                desc: "Milisaniye düzeyinde emir gerçekleştirme ile piyasa fırsatlarını kaçırmayın. Sunucu altyapımız düşük gecikme süresi için optimize edilmiştir.",
              },
              {
                icon: Shield,
                title: "Regüle Altyapı",
                desc: "MWALI lisansı altında faaliyet gösteren Felix Markets, müşteri fonlarını ayrıştırılmış hesaplarda korur.",
              },
              {
                icon: BarChart2,
                title: "Gelişmiş Grafikler",
                desc: "50+ teknik indikatör, çoklu zaman dilimi ve özelleştirilebilir grafik araçlarıyla piyasaları derinlemesine analiz edin.",
              },
              {
                icon: Globe2,
                title: "Çoklu Piyasa Erişimi",
                desc: "Forex, emtia, endeks, hisse ve kripto varlıkları tek platformdan yönetin. 6 farklı varlık sınıfı, 1000+ enstrüman.",
              },
              {
                icon: Clock,
                title: "7/24 Piyasa Takibi",
                desc: "Kripto piyasaları 7/24, forex piyasaları hafta içi kesintisiz açıktır. Mobil ve masaüstünden her an erişim sağlayın.",
              },
              {
                icon: Lock,
                title: "Güvenli İşlem Ortamı",
                desc: "256-bit SSL şifreleme, iki faktörlü kimlik doğrulama ve gelişmiş dolandırıcılık korumasıyla güvende olun.",
              },
            ].map((f) => (
              <div key={f.title} className="group">
                <div className="w-9 h-9 rounded-md bg-emerald/10 flex items-center justify-center mb-3 group-hover:bg-emerald/20 transition-colors">
                  <f.icon className="h-4 w-4 text-emerald" />
                </div>
                <h3 className="text-sm font-semibold text-slate-dark mb-1.5">{f.title}</h3>
                <p className="text-xs text-gray-400 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Piyasalar — yatay scroll kartlar */}
      <section className="bg-gray-50 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-5">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="text-xs font-semibold text-emerald uppercase tracking-wider mb-2">Piyasalar</p>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-dark">
                İşlem Yapabileceğiniz Varlıklar
              </h2>
            </div>
            <Link href="/hizmetler" className="hidden md:inline-flex items-center text-xs font-medium text-emerald hover:underline">
              Tümünü Gör <ChevronRight className="h-3 w-3 ml-0.5" />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            {[
              { name: "Forex", count: "60+ çift" },
              { name: "Metaller", count: "10+ varlık" },
              { name: "Endeksler", count: "20+ endeks" },
              { name: "Emtialar", count: "15+ emtia" },
              { name: "Hisseler", count: "500+ hisse" },
              { name: "Kripto", count: "30+ coin" },
            ].map((m) => (
              <Link
                key={m.name}
                href="/hizmetler"
                className="bg-white border border-gray-100 rounded-lg p-4 text-center hover:border-emerald/40 hover:shadow-sm transition-all"
              >
                <p className="text-sm font-semibold text-slate-dark">{m.name}</p>
                <p className="text-[10px] text-gray-400 mt-1">{m.count}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Nasıl Başlanır — 3 adım yatay */}
      <section className="bg-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-5">
          <div className="text-center mb-12">
            <p className="text-xs font-semibold text-emerald uppercase tracking-wider mb-2">Başlangıç</p>
            <h2 className="text-2xl md:text-3xl font-bold text-slate-dark">
              3 Adımda İşleme Başlayın
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { n: "1", title: "Kayıt Olun", desc: "Online formu doldurun, kimlik doğrulamasını tamamlayın. İşlem birkaç dakika sürer." },
              { n: "2", title: "Bakiye Yükleyin", desc: "Banka havalesi veya kart ile minimum 100$ yatırım yaparak hesabınızı aktif edin." },
              { n: "3", title: "İşlem Yapın", desc: "MT5 platformuna giriş yapın ve 1000+ enstrümanda anında işlem yapmaya başlayın." },
            ].map((step) => (
              <div key={step.n} className="relative bg-gray-50 rounded-xl p-6">
                <span className="absolute -top-3 left-6 bg-emerald text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center">
                  {step.n}
                </span>
                <h3 className="text-sm font-semibold text-slate-dark mt-2 mb-2">{step.title}</h3>
                <p className="text-xs text-gray-400 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA — yeşil arka plan */}
      <section className="bg-emerald">
        <div className="max-w-7xl mx-auto px-5 py-14 md:py-20">
          <div className="max-w-2xl mx-auto text-center space-y-5">
            <h2 className="text-2xl md:text-3xl font-bold text-white">
              Canlı Piyasalara Hemen Bağlanın
            </h2>
            <p className="text-emerald-50 text-sm md:text-base">
              Felix Markets Online ile gerçek zamanlı fiyat akışı, hızlı emir iletimi
              ve güvenli altyapıyla trading deneyiminizi bir üst seviyeye taşıyın.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
              <a
                href="https://felixmarketsglobal.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center h-10 px-6 text-sm font-medium text-emerald bg-white hover:bg-gray-50 rounded-lg transition-colors"
              >
                Ücretsiz Hesap Aç
                <ArrowUpRight className="ml-1.5 h-4 w-4" />
              </a>
              <Link
                href="/iletisim"
                className="inline-flex items-center justify-center h-10 px-6 text-sm font-medium text-white border border-white/30 hover:bg-white/10 rounded-lg transition-colors"
              >
                Bize Ulaşın
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Güvenlik — minimal */}
      <section className="bg-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-5">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-xs font-semibold text-emerald uppercase tracking-wider mb-2">Güvenlik</p>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-dark mb-4">
                Fonlarınız Güvende
              </h2>
              <p className="text-sm text-gray-500 leading-relaxed mb-6">
                Felix Markets, müşteri fonlarını ayrıştırılmış hesaplarda tutar.
                MWALI lisansı ve uluslararası denetim standartlarıyla yatırımlarınız
                en üst düzeyde korunur.
              </p>
              <div className="space-y-3">
                {[
                  "Ayrıştırılmış müşteri hesapları",
                  "MWALI regülasyonlu",
                  "256-bit SSL şifreleme",
                  "İki faktörlü kimlik doğrulama",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald" />
                    <span className="text-xs text-gray-500">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-gray-50 rounded-2xl p-8 text-center">
              <Activity className="h-12 w-12 text-emerald mx-auto mb-4" />
              <p className="text-lg font-semibold text-slate-dark mb-2">MetaTrader 5</p>
              <p className="text-xs text-gray-400 mb-4">
                Dünyanın en popüler trading platformuyla masaüstü ve mobilde işlem yapın.
              </p>
              <Link
                href="/yatirim-rehberi"
                className="inline-flex items-center text-xs font-medium text-emerald hover:underline"
              >
                Eğitim Merkezine Git <ChevronRight className="h-3 w-3 ml-0.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
