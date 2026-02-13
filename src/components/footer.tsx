import Link from "next/link";
import { Activity } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-5 py-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-10">
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="inline-flex items-center gap-1.5 mb-3">
              <Activity className="h-4 w-4 text-emerald" />
              <span className="text-sm font-semibold text-slate-dark">
                FM<span className="text-emerald">Online</span>
              </span>
            </Link>
            <p className="text-xs text-gray-400 leading-relaxed max-w-[200px]">
              Canlı piyasalara anında erişim. Güvenli ve hızlı online işlem platformu.
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold text-gray-800 uppercase tracking-wider mb-3">Platform</p>
            <ul className="space-y-2">
              <li><Link href="/hizmetler" className="text-xs text-gray-400 hover:text-emerald transition-colors">Piyasalar</Link></li>
              <li><Link href="/yatirim-rehberi" className="text-xs text-gray-400 hover:text-emerald transition-colors">Eğitim Merkezi</Link></li>
              <li><Link href="/blog" className="text-xs text-gray-400 hover:text-emerald transition-colors">Gündem</Link></li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold text-gray-800 uppercase tracking-wider mb-3">Şirket</p>
            <ul className="space-y-2">
              <li><Link href="/hakkimizda" className="text-xs text-gray-400 hover:text-emerald transition-colors">Kurumsal</Link></li>
              <li><Link href="/iletisim" className="text-xs text-gray-400 hover:text-emerald transition-colors">Destek</Link></li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold text-gray-800 uppercase tracking-wider mb-3">Yardım</p>
            <ul className="space-y-2">
              <li><Link href="/iletisim" className="text-xs text-gray-400 hover:text-emerald transition-colors">Destek Merkezi</Link></li>
              <li><Link href="/hizmetler" className="text-xs text-gray-400 hover:text-emerald transition-colors">Piyasalar</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-100 pt-6">
          <p className="text-[10px] text-gray-300 leading-relaxed mb-4">
            Risk Uyarısı: Kaldıraçlı ürünlerde işlem yapmak sermayeniz için yüksek risk taşır. Yatırdığınız tutardan fazlasını kaybedebilirsiniz. Bu ürünler her yatırımcı için uygun değildir. Felix Markets, Comoros Birliği&apos;nde HT00324040 kayıt numarasıyla tescil edilmiştir.
          </p>
          <p className="text-[10px] text-gray-300">
            © {new Date().getFullYear()} Felix Markets Online. Tüm hakları saklıdır.
          </p>
        </div>
      </div>
    </footer>
  );
}
