import { Scroll3DCanvas } from "@/components/scroll-3d-canvas";
import { ScrollRail } from "@/components/scroll-rail";
import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { WorksSection } from "@/components/works-section";
import { IdentitySection } from "@/components/identity-section";
import { ConnectSection } from "@/components/connect-section";
import { LegalFooter } from "@/components/legal-modal";

export default function HomePage() {
  return (
    <div className="flex-mode-layout relative flex min-h-[100dvh] flex-col overflow-x-clip bg-[var(--bg-canvas)] text-[var(--text-primary)] safe-top safe-bottom">
      <Scroll3DCanvas />
      <ScrollRail />
      <Header />
      <main className="relative z-10 flex-1 overflow-x-clip">
        <div className="flex-mode-top">
          <Hero />
          <WorksSection />
        </div>
        <div className="flex-mode-bottom">
          <IdentitySection />
          <ConnectSection />
        </div>
      </main>
      <LegalFooter />
    </div>
  );
}
