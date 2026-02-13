import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admin Panel | Felix Markets Online",
  robots: { index: false, follow: false },
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
