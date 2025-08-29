import Image from "next/image";
import IconFacebook from "@/app/assets/ic-social-facebook@4x.svg";
import IconTwitter from "@/app/assets/ic-social-twitter@4x.svg";
import IconInstagram from "@/app/assets/ic-social-instagram@4x.svg";

const Footer = () => {
  return (
    <footer className="flex flex-col px-6 bg-[#4A6EA5] my-8 py-8">
      <div className="flex justify-around text-gray-100">
        <div className="flex flex-col items-start gap-4">
          <h3 className="text-lg font-bold">Contact Us</h3>
          <ul className="flex flex-col items-start gap-2">
            <li>Customer Service</li>
            <li>Service Protection</li>
            <li>Feedback Situs Web</li>
          </ul>
        </div>
        <div className="flex flex-col items-center gap-4">
          <h3 className="text-lg font-bold">About Us</h3>
          <ul className="flex flex-col items-center gap-2">
            <li>About TiketQ</li>
            <li>News</li>
            <li>Resources and Policies</li>
          </ul>
          <div className="flex mx-auto justify-center gap-4 py-4">
            <Image src={IconFacebook} alt="facebook" width={35} />
            <Image src={IconTwitter} alt="twitter" width={35} />
            <Image src={IconInstagram} alt="instagram" width={35} />
          </div>
        </div>
        <div className="flex flex-col items-end gap-4">
          <h3 className="text-lg font-bold">Get the App</h3>
          <ul className="flex flex-col items-end gap-2">
            <li>Android App</li>
            <li>Iphone App</li>
          </ul>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
