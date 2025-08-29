"use client";

import HeroBanner from "@/app/assets/hero-banner.webp";
import Image from "next/image";
import HeroForm from "@/components/atoms/Hero/HeroForm";

const HeroActionSection = () => {
  return (
    <div className="w-full h-[28rem] relative flex">
      <Image
        src={HeroBanner}
        alt="instagram"
        className="w-screen h-[28rem] object-cover object-left"
      />
      <HeroForm />
    </div>
  );
};

export default HeroActionSection;
