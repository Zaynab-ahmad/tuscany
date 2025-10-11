"use client";

import Image from "next/image";
import ContactUsBox from "../../components/ContactUsBox/ContactUsBox";
import { useTranslation } from "react-i18next";

const ContactUs = () => {
  const { t, i18n } = useTranslation("contact");

  const isArabic = i18n.language === "ar";

  return (
    <div className="relative bg-linear-to-t from-myOrange/80 to-myOrange/20 overflow-visible py-[60px] lg:mt-24 mt-0">
      <div
        className={`myContainer grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center justify-items-center 
        ${isArabic ? "lg:flex-row-reverse" : ""}`}
      >
        <div className={`z-10 ${isArabic ? "lg:order-2" : "lg:order-1"}`}>
          <ContactUsBox
            title={t("title")}
            text={t("text")}
            buttonText={t("buttonText")}
          />
        </div>

        <div
          className={`absolute bottom-0 ${
            isArabic ? "left-50" : "right-50"
          } xl:w-[430px] lg:w-[330px] w-[230px] hidden lg:block h-auto z-0`}
        >
          <Image
            src="/images/contactUs.webp"
            alt="contact us"
            width={430}
            height={600}
            className="object-contain"
          />
        </div>
      </div>
    </div>
  );
};

export default ContactUs;
