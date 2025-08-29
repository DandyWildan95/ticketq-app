import Image from "next/image";
// import { Button } from "@/components/ui/button";
import FlightBanner from "@/assets/flight-banner.png";

const HeroActionBanner = () => {
  return (
    <div className="w-full h-full relative flex">
      <Image
        src={FlightBanner}
        alt="flight banner"
        className="w-screen max-h-[34rem] object-cover object-left"
      />
      <div className="absolute h-full w-1/2 right-0 py-4 pl-20 pr-8"></div>
    </div>
  );
};
export default HeroActionBanner;
