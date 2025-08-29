"use client";
import { useState } from "react";
import FerrysBanner from "@/assets/ferrys-banner.webp";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import OneWayTripForm from "@/components/molecules/ferrys/ heroFormSection/OneWayTripForm";
import RoundTripForm from "./ heroFormSection/RoundTripForm";

const NavFormSection = [
  {
    id: 1,
    label: "One Way",
  },
  {
    id: 2,
    label: "Round Trip",
  },
];

const HeroActionSection = () => {
  const [formSection, setFormSection] = useState(1);
  return (
    <div className="w-full h-full relative flex">
      <Image
        src={FerrysBanner}
        alt="instagram"
        className="w-screen max-h-[34rem] object-cover object-left"
      />
      <div className="absolute h-full w-1/2 right-0 py-4 pl-20 pr-8">
        <div className="bg-black/40 h-full rounded-2xl flex flex-col justify-center">
          <div className="flex flex-col px-8 py-4">
            <div className="grid grid-cols-2 gap-4">
              {NavFormSection.map((item) => {
                return (
                  <Button
                    key={item.id}
                    onClick={() => setFormSection(item.id)}
                    className={`${
                      formSection === item.id
                        ? "bg-[#FF782C] text-[#1E1E1E] border border-[#2C67BF]"
                        : "text-[#757575] border border-[#2C67BF] bg-[#D9D9D9]"
                    }`}
                  >
                    {item.label}
                  </Button>
                );
              })}
            </div>
            {formSection === 1 ? <OneWayTripForm /> : <RoundTripForm />}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroActionSection;
