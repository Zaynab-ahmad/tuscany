import Image from "next/image";
import PopularCardFeature from "../../PopularCardFeature/PopularCardFeature";
import { useTranslation } from "react-i18next";

interface FeatureItem {
  iconSrc: string;
  txt: string;
}

interface PopularCardProp {
  src: string;
  title?: string;
  price?: number;
  features?: FeatureItem[];
  button: string;
}

const PopularCard = ({ src, features, title, price, button }: PopularCardProp) => {
    const { t } = useTranslation("popular");
  return (
    <div className="flex flex-col rounded-3xl shadow-[0_0_20px_rgba(0,0,0,0.10)] ">
      <div className="w-full aspect-square relative">
        <Image
          src={src}
          alt="popular image"
          fill
          className="object-contain rounded-t-3xl"
        />
      </div>
      <div className="flex flex-col p-6 gap-4">
        <h3 className="text-xl font-extrabold">{title}</h3>
        <p className="text-5xl text-myOrange font-bold">
          <sup className="text-foreground/20 text-xl relative -top-6">€ </sup>
          {price}
          <sub className="text-foreground/20 text-lg">/{t("day")}</sub>
        </p>

        {(features || []).map((item, index) => (
          <PopularCardFeature key={index} src={item.iconSrc} txt={item.txt} />
        ))}

        <button className="border-myOrange rounded-[50px] border-1 text-myOrange text-xl font-semibold py-3 px-6 w-full">
         {button}
        </button>
      </div>
    </div>
  );
};

export default PopularCard;
 