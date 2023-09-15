import { Nunito, Orbitron } from "next/font/google";
import Link from "next/link";
import { RiMenu3Fill } from "react-icons/ri";
import { FiUser } from "react-icons/fi";
import { IoClose } from "react-icons/io5";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { useRouter } from "next/router";
import { AiFillSetting, AiOutlineLogout } from "react-icons/ai";
import Image from "next/image";

const orbriton = Orbitron({ subsets: ["latin"] });
const nunito = Nunito({ subsets: ["latin"] });

const Header = () => {
  const router = useRouter();
  const [isMenuOpen, setMenuOpen] = useState(false);
  const [isOptionsOpen, setOptionsOpen] = useState(false);
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflowY = "hidden";
    } else {
      document.body.style.overflowY = "scroll";
    }
  }, [isMenuOpen]);
  const Button = ({ value, onClick, id, type, className }) => {
    return (
      <button
        id={id}
        type={type || "button"}
        className={
          "max-w-[200px] py-2 rounded-md text-sm px-4 bg-black text-white font-bold hover:brightness-100 brightness-75 cursor-pointer" +
          className
        }
        onClick={onClick || undefined}
      >
        {value}
      </button>
    );
  };

  return (
    <>
      <nav className="flex flex-row justify-between items-center pt-4 pb-6 px-10 z-50">
        <div>
          <Link
            href={"/"}
            className={`flex flex-row ${orbriton.className} font-bold text-sm`}
          >
            <Image src={"/avs.png"} width={20} height={20} alt="logo" />
            <span className="mt-2">IVerseSynthetics</span>
          </Link>
        </div>
        <div className="flex flex-row space-x-4 text-xl font-bold">
          <FiUser
            className="cursor-pointer"
            onClick={() => setOptionsOpen(!isOptionsOpen)}
          />
          {isMenuOpen ? (
            <IoClose
              className="cursor-pointer"
              onClick={() => setMenuOpen(!isMenuOpen)}
            />
          ) : (
            <RiMenu3Fill
              className="cursor-pointer"
              onClick={() => setMenuOpen(!isMenuOpen)}
            />
          )}
        </div>
      </nav>
      {isOptionsOpen ? (
        <>
          <div className=" transition-all absolute right-20 lg:right-10 lg:w-40 lg:h-40 w-32 h-32 rounded-md  border-2 border-black p-4 flex flex-col justify-center items-center space-y-4 z-50 backdrop-blur-lg  shadow-2xl">
            <Link
              href={"/user/options"}
              className="flex flex-col justify-center items-center"
            >
              <AiFillSetting className="text-base mt-1" />
              options
            </Link>
            <button
              onClick={() => {
                sessionStorage.clear();
                toast.success("Logging out successfull");
                router.push("/auth/login");
              }}
              className="flex flex-col justify-center items-center"
            >
              <AiOutlineLogout />
              logout
            </button>
          </div>
        </>
      ) : (
        <></>
      )}
      {isMenuOpen ? (
        <>
          <div
            className={`absolute w-full md:w-1/3 md:right-0 h-[89.5vh] bg-[#1414142a] shadow-xl backdrop-blur-2xl flex flex-col justify-center items-center space-y-8 z-50 ${nunito.className} font-bold`}
          >
            <Link href={"/"}>Dashboard</Link>
            <Link href={"/user/images"}>Gallery</Link>
            <Link href={"/user/texts"}>Library</Link>
            <Button
              value={"Log Out"}
              onClick={() => {
                sessionStorage.clear();
                toast.success("Logging out successfull");
                router.push("/auth/login");
              }}
            />
          </div>
        </>
      ) : (
        <></>
      )}
    </>
  );
};

export default Header;
