import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import { TickerDark, TickerLight } from "@/components/Ticker";
import { ClientFeatures, FeatureSep, MerchantFeatures } from "@/components/Features";
import { ClientPhonePanel, MerchantPhonePanel } from "@/components/PhonePanel";
import HowItWorks from "@/components/HowItWorks";
import Achievements from "@/components/Achievements";
import Gallery from "@/components/Gallery";
import FinalCTA from "@/components/FinalCTA";
import ScrollReveal from "@/components/ScrollReveal";

export default function Home() {
  return (
    <>
      <ScrollReveal />
      <Nav />
      <main>
        <Hero />
        <TickerDark />

        {/* CLIENT — s1 + s2 : téléphone sticky sur la droite */}
        <div className="features-wrap">
          <ClientFeatures />
          <ClientPhonePanel />
        </div>

        {/* SÉPARATEUR — pas de téléphone */}
        <FeatureSep />

        {/* COMMERÇANTS — s3 + s4 : téléphone sticky sur la droite */}
        <div className="features-wrap">
          <MerchantFeatures />
          <MerchantPhonePanel />
        </div>

        <TickerLight />
        <HowItWorks />
        <Achievements />
        <Gallery />
        <FinalCTA />
      </main>
    </>
  );
}
