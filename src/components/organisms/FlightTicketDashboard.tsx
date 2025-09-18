import HeroActionBanner from "../molecules/flight/HeroActionBanner";
import PartnerSection from "@/components/molecules/flight/PartnerSection";
import GuaranteeSection from "../molecules/flight/GuaranteeSection";
const FlightTicketDashboard = () => {
  return (
    <div className="flex flex-col">
      <HeroActionBanner />
      <PartnerSection />
      <GuaranteeSection />
    </div>
  );
};

export default FlightTicketDashboard;
