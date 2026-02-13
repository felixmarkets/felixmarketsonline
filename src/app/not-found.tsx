import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center bg-white">
      <div className="text-center space-y-4 px-5">
        <p className="text-5xl font-bold text-emerald">404</p>
        <p className="text-lg font-semibold text-slate-dark">Sayfa Bulunamadı</p>
        <p className="text-sm text-gray-400 max-w-sm mx-auto">
          Aradığınız sayfa mevcut değil veya taşınmış olabilir.
        </p>
        <Link
          href="/"
          className="inline-flex items-center h-9 px-4 text-sm font-medium text-white bg-emerald hover:bg-emerald-dark rounded-lg transition-colors"
        >
          Ana Sayfaya Dön
        </Link>
      </div>
    </div>
  );
}
