import Image from "next/image";
import SecuredPayment1 from "@/assets/SecuredPayment1.png";
import SecuredPayment2 from "@/assets/SecuredPayment3.png";
import SecuredPayment3 from "@/assets/SecuredPayment2.png";

const GuaranteeSection = () => {
  return (
    <div className="bg-[#4267B2] w-full flex flex-col items-center justify-center py-8 text-[#FFFFFF] gap-8">
      <span className="text-3xl font-bold ">Why Book With TiketQ</span>
      <div className="grid w-full grid-cols-3 px-30">
        <div className="text-center flex flex-col justify-center items-center mx-12 gap-2">
          <Image src={SecuredPayment1} alt={"farmmerce-icon"} width={128} />
          <h3 className="text-lg font-bold">Secure Transaction Guaranted</h3>
          <p className="text-xs">
            Security and privacy of your online transaction are protected by
            RapidSSL authorized technology. Receive instant confirmation and
            e-ticket directly in your email.
          </p>
        </div>
        <div className="text-center flex flex-col justify-center items-center mx-12 gap-2">
          <Image src={SecuredPayment2} alt={"farmmerce-icon"} width={128} />
          <h3 className="text-lg font-bold">Assistance and Suppport</h3>
          <p className="text-xs">
            We can help you navigate changes in travel plans, flight delays,
            cancellations, or unforeseen circumstances.
          </p>
        </div>
        <div className="text-center flex flex-col justify-center items-center mx-12 gap-2">
          <Image src={SecuredPayment3} alt={"farmmerce-icon"} width={128} />
          <h3 className="text-lg font-bold">Variuos Payment Option</h3>
          <p className="text-xs">
            Easy transaction with various payment options from ATM Transfer,
            Credit Card to Internet Banking.
          </p>
        </div>
      </div>
    </div>
  );
};

export default GuaranteeSection;
