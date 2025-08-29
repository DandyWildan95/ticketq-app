const PartnerImages = [
  { id: 1, image: "", title: "" },
  { id: 2, image: "", title: "" },
  { id: 3, image: "", title: "" },
  { id: 4, image: "", title: "" },
];
import ImageSquare from "@/app/assets/image-square.svg";
import Image from "next/image";
const FerryPartnerSection = () => {
  return (
    <div className="w-full flex flex-col mx-auto items-center justify-center">
      <div className="flex flex-col items-center my-16">
        <h3 className="text-lg font-bold">Our Ferry Partners</h3>
      </div>
      <div className="flex gap-8 mx-20 mb-20">
        {PartnerImages.map((partner) => {
          return (
            <div key={partner.id}>
              <Image
                src={ImageSquare}
                alt={partner.title}
                key={partner.id}
                height={282}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default FerryPartnerSection;
