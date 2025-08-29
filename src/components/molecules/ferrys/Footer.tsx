import ContactUsSection from "@/components/atoms/ferrys/footer/ContactUsSection";
import AboutUsSection from "@/components/atoms/ferrys/footer/AboutUsSection";
import GetTheAppSection from "@/components/atoms/ferrys/footer/GetTheAppSection";
const Footer = () => {
  return (
    <footer className="flex flex-col px-6 bg-[#4A6EA5] my-8 py-8">
      <div className="flex justify-around text-gray-100">
        <ContactUsSection />
        <AboutUsSection />
        <GetTheAppSection />
      </div>
    </footer>
  );
};

export default Footer;
