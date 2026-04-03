import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { ActionForm } from "./components/ActionForm";
import { BuyoutSection } from "./components/BuyoutSection";
import { RentalSection } from "./components/RentalSection";
import { AccessoriesSection } from "./components/AccessoriesSection";
import { InsuranceBanner } from "./components/InsuranceBanner";
import { ServicesSection } from "./components/ServicesSection";
import { PromoBanner } from "./components/PromoBanner";
import { PickupLocationsSection } from "./components/PickupLocationsSection";
import { FAQSection } from "./components/FAQSection";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="page">
      <main className="mobile-wrap">
        <Header />
        <Hero />
        <ActionForm />
        <BuyoutSection />
        <RentalSection />
        <AccessoriesSection />
        <InsuranceBanner />
        <ServicesSection />
        <PromoBanner />
        <PickupLocationsSection />
        <FAQSection />
      </main>
      <Footer />
    </div>
  );
}
