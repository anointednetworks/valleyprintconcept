import HeroSection from "@/components/HeroSection";
import ServiceHighlights from "@/components/ServiceHighlights";
import NewsletterSubscription from "@/components/NewsletterSubscription";

export default function Page() {
  return (
    <main className="min-h-screen bg-background">
      <HeroSection />
      <ServiceHighlights />
      <NewsletterSubscription />
    </main>
  );
}
