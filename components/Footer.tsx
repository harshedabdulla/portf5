import { FaLocationArrow } from "react-icons/fa6";
import { socialMedia } from "@/data";
import MagicButton from "./ui/MagicButton";

const Footer = () => {
  return (
    <footer className="w-full max-w-7xl mx-auto pt-20 pb-10 px-4 border-t border-neutral-900 mt-20" id="contact">
      <div className="flex flex-col items-center">
        <h1 className="text-3xl md:text-5xl font-bold text-center text-white lg:max-w-[45vw] mb-6 drop-shadow-lg">
          Hiring for a <br />remote {" "}
          <span className="text-neutral-300 italic font-serif">
            blockchain role?
          </span>
        </h1>
        <p className="text-neutral-400 font-light text-center mb-10 max-w-lg">
          I&apos;m open to remote roles in smart contracts, account abstraction and tokenization. Email is the fastest way to reach me.
        </p>
        <a href="mailto:harshed2004@gmail.com" className="mb-20">
          <MagicButton
            title="Let's get in touch"
            icon={<FaLocationArrow />}
            position="right"
            otherClasses="!bg-[#111] !border-neutral-800 text-white font-mono text-xs hover:bg-[#222]"
          />
        </a>
      </div>
      
      <div className="flex mt-16 md:flex-row flex-col justify-between items-center border-t border-neutral-900 pt-8">
        <p className="md:text-base text-sm font-light text-neutral-500 mb-6 md:mb-0">
          Copyright © 2026 Harshed Abdulla
        </p>

        <div className="flex items-center gap-4">
          {socialMedia.map((info) => (
            <a key={info.id} href={info.link} target="_blank" rel="noreferrer" className="h-10 px-3 flex gap-2 justify-center items-center bg-black/60 backdrop-blur-md rounded-none border border-neutral-800/80 hover:border-neutral-500 hover:bg-black/80 transition-all duration-300 text-neutral-400 hover:text-white text-xs font-mono">
                <img src={info.img} alt="" width={16} height={16} className="opacity-70" />
                {info.name}
            </a>
          ))}
          <a href="/resume.pdf" target="_blank" rel="noreferrer" className="h-10 px-3 flex items-center border border-neutral-800/80 hover:border-neutral-500 text-neutral-400 hover:text-white text-xs font-mono transition-all duration-300">Resume</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;