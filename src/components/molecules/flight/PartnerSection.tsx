import Image from "next/image";
import Airlines1 from "@/assets/airlines-1.png";
import Airlines2 from "@/assets/airlines-2.png";
import Payment from "@/assets/payment.png";
const PartnerSection = () => {
  return (
    <div className="w-5xl grid grid-cols-2 mx-auto my-12">
      <div className="flex justify-center border-r border-[#4267B2]/50 px-14">
        <div className="flex flex-col items-center ">
          <h3 className="text-lg font-semibold">Airlines Partners</h3>
          <p className="text-sm text-[#131313]">
            Domestic & Internarional Airlines Partners
          </p>
          <div className="flex justify-center">
            <Image src={Airlines1} alt={"farmmerce-icon"} height={282} />
            <Image src={Airlines2} alt={"farmmerce-icon"} height={282} />
          </div>
        </div>
      </div>
      <div className="flex justify-center border-l border-[#4267B2]/50 px-14">
        <div className="flex flex-col items-center">
          <h3 className="text-lg font-semibold">Payments Partners</h3>
          <div className="flex justify-center">
            <Image src={Payment} alt={"farmmerce-icon"} height={282} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default PartnerSection;
