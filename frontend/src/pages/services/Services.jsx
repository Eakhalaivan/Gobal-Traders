import Navbar from "../../components/navigation/Navbar";
import Footer from "../../components/navigation/Footer";
import BackButton from "../../components/common/Button";
import ServicesSection from "../../components/home/ServicesSection";
import KVFreightServices from "../../components/services/KVFreightServices";
import WhyChooseUsSection from "../../components/home/WhyChooseUsSection";
import MagneticButton from "../../components/common/MagneticButton";

function Services() {
  return (
    <div className="min-h-screen bg-[#F7F8FA] text-[#172033]">
      <Navbar />

      <main id="main-content" className="pt-20">
        <section className="bg-[#101C35] px-6 py-16 text-white">
          <div className="mx-auto max-w-7xl">
            <BackButton to="/" label="Back to Home" className="mb-6" />
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#D6A84F]">
              GlobalTrade Solutions
            </p>
            <h1 className="font-editorial mt-3 text-4xl font-bold sm:text-5xl">
              International Trade &amp; Logistics Services
            </h1>
            <p className="mt-4 max-w-2xl text-slate-300">
              Complete sourcing, quality control, bulk export packing, freight
              coordination, and customs documentation services tailored to global
              wholesalers.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <MagneticButton to="/buyer-enquiry" variant="gold">
                Submit Buyer Enquiry
              </MagneticButton>
              <MagneticButton to="/supplier-enquiry" variant="glass">
                Register Supplier Supply
              </MagneticButton>
            </div>
          </div>
        </section>

        <ServicesSection />
        <KVFreightServices />
        <WhyChooseUsSection />
      </main>

      <Footer />
    </div>
  );
}

export default Services;
