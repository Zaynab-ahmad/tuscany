import initializeTranslations from "../i18n";
import TranslationsProvider from "../../components/TranslationsProvider";
import Hero from "../../Sections/Hero/Hero";
import Slider from "../../components/Slider/Slider";
import ExploreCard from "../../components/Cards/ExploreCard/ExploreCard";
import WelcomeSec from "../../Sections/WelcomeSec/WelcomeSec";
import ContactUs from "../../Sections/ContactUs/ContactUs";
import Auto from "../../Sections/Auto/Auto";
import BookBikeSec from "../../Sections/BookBikeSec/BookBikeSec";
import PopularSec from "../../Sections/PopularSec/PopularSec";
import TestimonialCard from "../../components/Cards/TestimonialCard/TestimonialCard";

const i18nNamespaces = [
  "navigation",
  "hero",
  "welcome",
  "slider",
  "exploreCard",
  "testimonialCard",
  "contact",
  "auto",
  "bike",
  "bikeForm",
  "popular",
  "footer",
  "authModal"
];
export default async function Home(props: { params: Promise<{ locale: string }> }) {
  const { locale } = await props.params; 

// async function Home({ params: { locale } }: { params: { locale: string } }) {
 const { t, resources } = await initializeTranslations(locale, i18nNamespaces);

 const exploreCardsData = t("exploreCard:exploreCard", {
   returnObjects: true,
 }) as Array<{
   image: string;
   title: string;
   date: string;
   price: string;
   people: string;
   description: string;
 }>;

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
          home={true}
        />

        <Slider
          cardsPerView={4}
          title={t("slider:homeSliderTitle")}
          locale={locale}
        >
          {exploreCardsData.map((card, index) => (
            <ExploreCard key={index} {...card}locale ={locale}/>
          ))}
        </Slider>

        <WelcomeSec
          imageSrc="/images/welcome.webp"
          imageAlt="Welcome image"
          title={t("welcome:homeWelcomeTitle")}
          description={t("welcome:homeWelcomeDescription")}
          locale={locale}
        />

        <ContactUs />
        <Auto />
        <BookBikeSec />
        <PopularSec />

        <Slider cardsPerView={2} locale={locale}>
          {testimonialCardsData.map((card, index) => (
            <TestimonialCard key={index} {...card} />
          ))}
        </Slider>
      </div>
    </TranslationsProvider>
  );
}


