import { HeroSection } from "@/components/HeroSection";
import { AppealSection } from "@/components/AppealSection";
import { EvidenceSection } from "@/components/EvidenceSection";
import { DonationSection } from "@/components/DonationSection";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <AppealSection />
      <EvidenceSection />
      <DonationSection />
      <Footer />
    </main>
  );
}
