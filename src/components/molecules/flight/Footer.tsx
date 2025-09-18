import ContactUsSection from "../../atoms/flight/footer/ContactUsSection";
import AboutUsSection from "../../atoms/flight/footer/AboutUsSection";
import GetTheAppSection from "../../atoms/flight/footer/GetTheAppSection";
const Footer = () => {
  return (
    <footer className="flex flex-col px-6 bg-[#FFFFFF] my-8 py-8">
      <div className="flex justify-around">
        <ContactUsSection />
        <AboutUsSection />
        <GetTheAppSection />
      </div>
    </footer>
  );
};

export default Footer;
