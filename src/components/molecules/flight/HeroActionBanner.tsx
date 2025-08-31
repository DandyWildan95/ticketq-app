import Image from "next/image";
import { Separator } from "@/components/ui/separator";
import FlightBanner from "@/assets/flight-banner.png";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

const HeroActionBanner = () => {
  return (
    <div className="w-full h-full relative flex max-h-[34rem] items-center">
      <Image
        src={FlightBanner}
        alt="flight banner"
        className="w-screen h-full object-cover object-left"
      />
      <div className="absolute w-full items-center flex justify-center z-20">
        <div className="bg-white h-16 w-full mx-auto max-w-3xl rounded-full flex items-center gap-2 py-4 text-[#4267B2] relative justify-between px-8">
          {/* <div>
            <p>From</p> */}
          <Popover>
            <PopoverTrigger>Open</PopoverTrigger>
            <PopoverContent align="start" className="mt-2">
              Place content for the popover here.
            </PopoverContent>
          </Popover>
          {/* </div> */}
          <Separator orientation="vertical" />
          <div>
            <p>To</p>
          </div>
          <Separator orientation="vertical" />
          <div>
            <p>No. of Passengers</p>
          </div>
          <Separator orientation="vertical" />
          <div>
            <p>Departure Date</p>
          </div>
          <Separator orientation="vertical" />
          <div>
            <p>Set Class</p>
          </div>
        </div>
      </div>
    </div>
  );
};
export default HeroActionBanner;
