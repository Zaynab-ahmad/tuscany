import Image from "next/image";
import initializeTranslations from "../../app/i18n";
import SiteInfo from "../../components/SiteInfo/SiteInfo";

interface WelcomeSecProps {
  imageSrc: string;
  imageAlt: string;
  title: string;
  description: string;
  showBorder?: boolean;
  locale: string;
}

const i18nNamespaces = ["infoData"];

async function WelcomeSec({
  imageSrc,
  imageAlt,
  title,
  locale,
  description,
  showBorder = false,
}: WelcomeSecProps) {
const { t } = await initializeTranslations(locale, i18nNamespaces);

const rawInfoData = t("infoData:infoData", { returnObjects: true })as Array<{
    num: number;
    text: string;
  }>;;
const infoData = Array.isArray(rawInfoData) ? rawInfoData : [];



  return (
    <section className="myContainer">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
        {/* Image Section */}
        <div className="order-2 lg:order-1">
          <div
            className={`${
              showBorder ? "border border-[#EFEFEF] rounded-3xl p-4" : ""
            }`}
          >
            <div className="relative w-full aspect-[4/3]">
              <Image
                src={imageSrc}
                alt={imageAlt}
                fill
                className={`xl:max-w-[408px] md:max-w-[308px] max-w-[208px] justify-self-center ${
                  showBorder ? "object-cover rounded-3xl" : "object-contain"
                }`}
                priority
              />
            </div>
          </div>
        </div>

        {/* Text / Info Section */}
        <SiteInfo
          title={title}
          description={description}
          infoData={infoData}
          locale={locale}
        />
      </div>
    </section>
  );
}

export default WelcomeSec;
