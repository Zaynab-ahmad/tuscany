"use client";
import Image from "next/image";
import { useTranslation } from "react-i18next";

const Footer = () => {
  const { t } = useTranslation("footer");

  // cast the arrays so TypeScript knows they are strings
const servicesList = t("servicesList", { returnObjects: true });
const servicesArray = Array.isArray(servicesList) ? servicesList : [];
const homeListRaw = t("homeList", { returnObjects: true });
const homeList = Array.isArray(homeListRaw) ? homeListRaw : [];
const helpListRaw = t("helpList", { returnObjects: true });
const helpList = Array.isArray(helpListRaw) ? helpListRaw : [];


  return (
    <footer className="bg-foreground text-white py-10 xl:mt-[120px] md:mt-[80px] mt-[40px]">
      <div className="myContainer mx-auto flex flex-col space-y-8">
        {/* Logo */}
        <div className="w-[75px] h-[75px] sm:w-[90px] sm:h-[90px] md:w-[110px] md:h-[110px] 2xl:w-[133px] 2xl:h-[130px] relative">
          <Image
            src="/icons/logo.svg"
            alt="Tuscany Logo"
            fill
            className="object-contain"
            quality={100}
          />
        </div>

        {/* Sections */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 border-y border-white/20 py-8">
          {/* Services */}
          <div>
            <h3 className="text-lg md:text-xl font-extrabold mb-4">
              {t("services")}
            </h3>
            <ul className="space-y-2 text-sm md:text-base font-semibold">
              {servicesArray.map((service, index) => (
                <li key={index}>
                  <a href="#" className="hover:text-myOrange transition-colors">
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Home */}
          <div>
            <h3 className="text-lg md:text-xl font-extrabold mb-4">
              {t("home")}
            </h3>
            <ul className="space-y-2 text-sm md:text-base font-semibold">
              {homeList.map((item, index) => (
                <li key={index}>
                  <a href="#" className="hover:text-myOrange transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Help */}
          <div>
            <h3 className="text-lg md:text-xl font-extrabold mb-4">
              {t("help")}
            </h3>
            <ul className="space-y-2 text-sm md:text-base font-semibold">
              {helpList.map((item, index) => (
                <li key={index}>
                  <a href="#" className="hover:text-myOrange transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacts */}
          <div>
            <h3 className="text-lg md:text-xl font-extrabold mb-4">
              {t("contacts")}
            </h3>
            <div className="space-y-3 text-sm md:text-base font-semibold">
              <div className="flex items-start gap-2">
                <Image
                  src="/icons/location.svg"
                  alt="location"
                  width={20}
                  height={20}
                />
                <span>{t("address")}</span>
              </div>
              <div className="flex items-center gap-2">
                <Image
                  src="/icons/phone.svg"
                  alt="phone"
                  width={20}
                  height={20}
                />
                <span>{t("phone")}</span>
              </div>
              <div className="flex items-center gap-2">
                <Image
                  src="/icons/mail.svg"
                  alt="mail"
                  width={20}
                  height={20}
                />
                <span>{t("email")}</span>
              </div>
            </div>
          </div>

          {/* Social Media */}
          <div>
            <h3 className="text-lg md:text-xl font-extrabold mb-4">
              {t("socialMedia")}
            </h3>
            <div className="flex gap-3">
              {[
                { src: "/icons/twitter.svg", alt: "twitter" },
                { src: "/icons/facebook.svg", alt: "facebook" },
                { src: "/icons/instagram.svg", alt: "instagram" },
              ].map((icon, index) => (
                <a
                  key={index}
                  href="#"
                  className={`${
                    index === 0 ? "w-8 h-8 bg-orange rounded-full" : ""
                  } flex items-center justify-center hover:opacity-80 transition-opacity`}
                >
                  <Image src={icon.src} alt={icon.alt} width={28} height={28} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="py-4 text-center">
          <p className="text-sm md:text-base opacity-80">{t("copyright")}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
