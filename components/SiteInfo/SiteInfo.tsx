import initializeTranslations from "../../app/i18n";
import Numbersbox from "../Numbersbox/Numbersbox";
import SectionsTit from "../SectionsTit";

interface InfoDataItem {
  num: number;
  text: string;
}

interface SiteProps {
  title: string;
  description: string;
  infoData: InfoDataItem[];
  locale: string; 
}

const i18nNamespaces = ["slider, infoData"];

const SiteInfo = async ({
  title,
  description,
  infoData,
  locale,
}: SiteProps) => {
  const { t } = await initializeTranslations(locale, i18nNamespaces);

  return (
    <div className="order-1 lg:order-2 space-y-8">
      <div className="space-y-[6px]">
        <p className="text-base font-semibold text-foreground/80 uppercase">
          {t("slider:welcome")}
        </p>
        <SectionsTit title={title} />
      </div>
      <p className="text-sm/[32px] md:text-lg">{description}</p>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-20">
        {infoData.map((box, index) => (
          <Numbersbox key={index} {...box} />
        ))}
      </div>
    </div>
  );
};

export default SiteInfo;
