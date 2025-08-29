import Image from "next/image";
import IconTiketQ from "@/assets/main-logo.svg";
const Header = () => {
  return (
    <header className="flex justify-center">
      <div className="w-4xl bg-[#4267B2] rounded-b-2xl py-4 flex items-center">
        <Image src={IconTiketQ} alt={"farmmerce-icon"} height={80} />
      </div>
    </header>
  );
};
export default Header;
