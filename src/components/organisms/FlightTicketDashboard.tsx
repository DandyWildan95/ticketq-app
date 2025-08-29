import HeroActionBanner from "../molecules/flight/heroFormSection/HeroActionBanner";
import PartnerSection from "@/components/molecules/flight/PartnerSection";
const FlightTicketDashboard = () => {
  return (
    <div className="flex flex-col">
      <HeroActionBanner />
      <PartnerSection />
    </div>
  );
};

export default FlightTicketDashboard;
