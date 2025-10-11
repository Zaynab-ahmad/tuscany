"use client";
import PopularCard from "../../components/Cards/PopularCard/PopularCard";
import SectionsTit from "../../components/SectionsTit";
import { useTranslation } from "react-i18next";

const PopularSec = () => {
  const { t } = useTranslation("popular");

  const popularCardsData = t("packages", { returnObjects: true }) as Array<{
    src: string;
    title: string;
    price: number;
    features: { iconSrc: string; txt: string }[];
    button: string
  }>;

  return (
    <div className="myContainer flex flex-col gap-5 lg:gap-10 xl:gap-[60px]">
      <SectionsTit title={t("title")} />
      <div className="grid xl:grid-cols-4 lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-5">
        {popularCardsData.map((card, index) => (
          <PopularCard
            key={index}
            src={card.src}
            title={card.title}
            price={card.price}
            features={card.features}
            button={card.button}
          />
        ))}
      </div>
    </div>
  );
};

export default PopularSec;
