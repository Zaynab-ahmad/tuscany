"use client"
import Image from "next/image";
import SearchBar from "../../components/SearchBox/SearchBox";
import ViewMoreBox from "../../components/ViewMoreBox/ViewMoreBox";
import { useTranslation } from "react-i18next";

interface HeroProps {
  src: string;
  title: string;
  paragraph: string;
  home: boolean;
  text?: string;
}

const Hero = ({ src, title, paragraph, home, text }: HeroProps) => {
  const { t } = useTranslation("hero"); 
  return (
    <div className="relative h-screen w-full">
      <Image
        src={src}
        alt="Hero Picture"
        fill
        priority
        style={{ objectFit: "cover" }}
        className="z-0"
      />

      <div className="absolute inset-0 z-10 flex flex-col items-center justify-center text-white text-center px-4">
        <h2 className="font-podcast xl:text-7xl text-2xl">{t(title)}</h2>
        <p className="mt-4 font-normal xl:text-2xl text-lg max-w-prose mx-auto">
          {t(paragraph)}
        </p>
        {home ? <SearchBar /> : <ViewMoreBox text={t(text ?? "")} />}
      </div>
    </div>
  );
};

export default Hero;
