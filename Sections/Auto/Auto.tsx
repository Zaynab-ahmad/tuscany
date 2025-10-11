// "use client";
// import AutoCard from "../../components/Cards/AutoCard/AutoCard";
// import { useTranslation } from "react-i18next";

// const Auto = () => {
//   const { t } = useTranslation("auto");

//   const auto = t("auto", { returnObjects: true }) as Array<{
//     src: string;
//     title: string;
//     text: string;
//   }>;

//   return (
//     <section className="myContainer">
//       <div className="flex space-x-8 overflow-x-auto scrollbar-hide hover:scrollbar-thumb-gray-400">
//         {auto.map((auto, index) => (
//           <div
//             key={index}
//             className="flex-shrink-0 w-[80%] sm:w-[45%] md:w-[30%] lg:w-[23%]"
//           >
//             <AutoCard src={auto.src} title={auto.title} text={auto.text} />
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// };

// export default Auto;
"use client";
import AutoCard from "../../components/Cards/AutoCard/AutoCard";
import { useTranslation } from "react-i18next";

const Auto = () => {
  const { t } = useTranslation("auto");

  const auto = t("auto", { returnObjects: true }) as Array<{
    src: string;
    title: string;
    text: string;
  }>;

  return (
    <section className="myContainer">
      <div className="flex space-x-8 overflow-x-auto scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-transparent hover:scrollbar-thumb-gray-500 transition-colors">
        {auto.map((auto, index) => (
          <div
            key={index}
            className="flex-shrink-0 w-[80%] sm:w-[45%] md:w-[30%] lg:w-[23%]"
          >
            <AutoCard src={auto.src} title={auto.title} text={auto.text} />
          </div>
        ))}
      </div>
    </section>
  );
};

export default Auto;
