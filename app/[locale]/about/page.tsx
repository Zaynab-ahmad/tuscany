
import initializeTranslations from "../../i18n";
import TranslationsProvider from "../../../components/TranslationsProvider";
import Hero from "../../../Sections/Hero/Hero";
import WelcomeSec from "../../../Sections/WelcomeSec/WelcomeSec";
import Slider from "../../../components/Slider/Slider";
import TestimonialCard from "../../../components/Cards/TestimonialCard/TestimonialCard";

const i18nNamespaces = [
  "navigation",
  "hero",
  "welcome",
  "slider",
  "testimonialCard",
];
export default async function About(props: { params: Promise<{ locale: string }> }) {
  const { locale } = await props.params; 

// async function About({ params: { locale } }: { params: { locale: string } }) {
  const { t, resources } = await initializeTranslations(locale, i18nNamespaces);
   const testimonialCardsData = t("testimonialCard:testimonialCard", {
     returnObjects: true,
   }) as Array<{
     name: string;
     avatar: string;
     message: string;
   }>;

  return (
    <TranslationsProvider
      namespaces={i18nNamespaces}
      locale={locale}
      resources={resources}
    >
      <div className="flex flex-col xl:space-y-[120px] md:space-y-[80px] space-y-[40px]">
        <Hero
          src="/images/hero.png"
          title="title"
          paragraph="paragraph"
          home={false}
          text="text"
        />
        <WelcomeSec
          imageSrc="/images/welcome2.webp"
          imageAlt="Welcome image"
          title={t("welcome:aboutWelcomeTitle")}
          description={t("welcome:aboutWelcomeDescription")}
          locale={locale}
          showBorder={true}
        />
        <Slider
          locale={locale}
          cardsPerView={2}
          title={t("slider:aboutSliderTitle")}
        >
          {testimonialCardsData.map((card, index) => (
            <TestimonialCard key={index} {...card} />
          ))}
        </Slider>
      </div>
    </TranslationsProvider>
  );
};
