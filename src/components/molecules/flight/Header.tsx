import Image from "next/image";
import IconTiketQ from "@/assets/flight-logo.svg";
import IDFlag from "@/assets/id-flag.png";
import { Menu, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";

const Header = () => {
  return (
    <header className="absolute z-20 top-0 left-0 right-0 flex justify-center">
      <div className="w-4xl bg-[#4267B2] rounded-b-2xl py-4 flex items-center justify-between">
        <div className="flex gap-2 items-center px-4">
          <Menu className="ml-2 shrink-0 text-white" />
          <Image src={IconTiketQ} alt={"farmmerce-icon"} height={36} />
        </div>
        <div className="flex gap-2 px-4">
          <div className="flex items-center px-4">
            <Image src={IDFlag} alt={"farmmerce-icon"} height={36} width={36} />
            <p className="text-white font-semibold">IDR</p>
            <ChevronDown className="ml-2 shrink-0 text-white" />
          </div>
          <div className="flex items-center gap-2">
            <p className="text-white">Login</p>
            <Button className="bg-white text-[#4267B2]">Register</Button>
          </div>
        </div>
      </div>
    </header>
  );
};
export default Header;
