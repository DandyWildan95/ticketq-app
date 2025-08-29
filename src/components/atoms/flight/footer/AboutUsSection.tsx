import Image from "next/image";
import IconFacebook from "@/assets/ic-social-facebook@4x.svg";
import IconTwitter from "@/assets/ic-social-twitter@4x.svg";
import IconInstagram from "@/assets/ic-social-instagram@4x.svg";
const AboutUsSection = () => {
  return (
    <div className="flex flex-col items-center gap-4">
      <h3 className="text-lg font-bold text-[#000000]">About Us</h3>
      <ul className="flex flex-col items-center gap-2 text-[#000000]/60">
        <li>About TiketQ</li>
        <li>News</li>
        <li>Resources and Policies</li>
      </ul>
      <div className="flex mx-auto justify-center gap-4 py-4 text-[#000000]">
        <Image src={IconFacebook} alt="facebook" width={35} />
        <Image src={IconTwitter} alt="twitter" width={35} />
        <Image src={IconInstagram} alt="instagram" width={35} />
      </div>
    </div>
  );
};

export default AboutUsSection;
