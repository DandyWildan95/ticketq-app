const CarouselImages = [
  { id: 1, image: "", title: "" },
  { id: 2, image: "", title: "" },
  { id: 3, image: "", title: "" },
  { id: 4, image: "", title: "" },
];
import ImagePotrait from "@/app/assets/image-potrait.svg";
import Image from "next/image";

const CarouselSection = () => {
  return (
    <div className="bg-[#2C67BF] flex gap-2 px-10 py-8">
      {CarouselImages.map((item) => {
        return (
          <div key={item.id}>
            <Image
              src={ImagePotrait}
              alt={item.title}
              key={item.id}
              height={479}
            />
          </div>
        );
      })}
    </div>
  );
};
export default CarouselSection;
