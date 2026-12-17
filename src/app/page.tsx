import { ScrollProgress } from "@/components/scroll-progress";
import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { MarqueeBand } from "@/components/marquee-band";
import { WorksSection } from "@/components/works-section";
import { IdentitySection } from "@/components/identity-section";
import { ConnectSection } from "@/components/connect-section";
import { LegalFooter } from "@/components/legal-modal";

export default function HomePage() {
  return (
    <div className="flex-mode-layout relative flex min-h-[100dvh] flex-col bg-[#f6f7f9] text-zinc-900 safe-top safe-bottom dark:bg-[#06080e] dark:text-slate-100">
      <ScrollProgress />
      <Header />
      <main className="relative z-10 flex-1 bg-[#f6f7f9] dark:bg-[#06080e]">
        <div className="flex-mode-top">
          <Hero />
          <MarqueeBand />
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
