import HeroAction from "../molecules/HeroActionSection";
import CarouselSection from "../molecules/CarouselSection";
import FerryPartnerSection from "../molecules/FerryPartnerSection";
const FerryTicketDashboard = () => {
  return (
    <div className="flex flex-col">
      <HeroAction />
      <CarouselSection />
      <FerryPartnerSection />
    </div>
  );
};
export default FerryTicketDashboard;
