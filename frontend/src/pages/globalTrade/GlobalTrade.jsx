import { Globe } from "lucide-react";
import Navbar from "../../components/navigation/Navbar";
import Footer from "../../components/navigation/Footer";
import BackButton from "../../components/common/Button";
import GlobalNetworkSection from "../../components/home/GlobalNetworkSection";
import WhyChooseUsSection from "../../components/home/WhyChooseUsSection";

function GlobalTrade() {
  return (
    <div className="min-h-screen bg-[#101C35] text-white">
      <Navbar />

      <main id="main-content" className="pt-20">
        <section className="border-b border-white/10 bg-[#091122] px-6 py-14">
          <div className="mx-auto max-w-7xl">
            <BackButton to="/" label="Back to Home" className="mb-6" />
            <span className="inline-flex items-center gap-2 rounded-full border border-[#D6A84F]/40 bg-[#D6A84F]/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#E4C076]">
              <Globe size={15} aria-hidden="true" />
              3D Maritime &amp; Air Trade Corridors
            </span>
            <h1 className="font-editorial mt-4 text-4xl font-bold sm:text-5xl">
              Global Trade Network
            </h1>
            <p className="mt-3 max-w-2xl text-slate-300">
              Explore our active international shipping corridors, regional port
              partners, and cargo consolidation hubs.
            </p>
          </div>
        </section>

        <GlobalNetworkSection />
        <WhyChooseUsSection />
      </main>

      <Footer />
    </div>
  );
}

export default GlobalTrade;
