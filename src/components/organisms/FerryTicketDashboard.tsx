import HeroAction from "../molecules/ferrys/HeroActionSection";
import CarouselSection from "../molecules/ferrys/CarouselSection";
import FerryPartnerSection from "../molecules/ferrys/FerryPartnerSection";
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
