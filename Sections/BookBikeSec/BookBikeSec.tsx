"use client"
import Image from "next/image";
import SectionsTit from "../../components/SectionsTit";
import BookBikeForm from "../../components/BookBikeForm/BookBikeForm";
import { useTranslation } from "react-i18next";



const BookBikeSec = () => {
    const { t, i18n } = useTranslation("bike");
      const isArabic = i18n.language === "ar";


  return (
    <section className="relative bg-linear-to-t from-myOrange/60 to-myOrange/20 py-[60px]">
      <div
        className={`myContainer flex flex-col lg:flex-row ${
          isArabic ? "lg:flex-row-reverse" : "lg:flex-row"
        } gap-8 lg:gap-12 items-center justify-center`}
      >
        {/* الفورم */}
        <div className="flex flex-col items-center space-y-8 z-10 w-full lg:w-1/2">
          <SectionsTit title={t("title")} />
          <BookBikeForm />
        </div>

        {/* الصورة */}
        <div className="relative w-full lg:w-1/2 h-auto z-0">
          <Image
            src="/images/bikepicture.png"
            alt="Bike"
            width={724}
            height={542}
            className="object-contain"
          />
        </div>
      </div>
    </section>

  );
}

export default BookBikeSec
