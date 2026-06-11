import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import BreakingNewsTicker from "@/components/layout/BreakingNewsTicker";
import SmoothScrollProvider from "@/providers/SmoothScrollProvider";

export default function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SmoothScrollProvider>
      <Header />
      <BreakingNewsTicker />
      <main className="flex-1">{children}</main>
      <Footer />
    </SmoothScrollProvider>
  );
}
