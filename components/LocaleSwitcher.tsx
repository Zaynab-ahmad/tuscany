// "use client";

// import { ChangeEvent, useEffect, useState } from "react";
// import { useRouter, usePathname } from "next/navigation";
// import { useTranslation } from "react-i18next";
// import i18nConfig from "../i18nConfig";

// export default function LocaleSwitcher() {
//   const { i18n } = useTranslation();
//   const router = useRouter();
//   const pathname = usePathname() || "/";
//   const [pendingLocale, setPendingLocale] = useState<string | null>(null);

//   const currentLocale = i18n?.language || i18nConfig.defaultLocale;

//   const handleChangeLocale = (e: ChangeEvent<HTMLSelectElement>) => {
//     const newLocale = e.target.value;
//     setPendingLocale(newLocale); 

//     const parts = pathname.split("/").filter(Boolean);
//     if (i18nConfig.locales.includes(parts[0])) {
//       parts[0] = newLocale;
//     } else {
//       parts.unshift(newLocale);
//     }
//     const newPath = "/" + parts.join("/");
//     router.push(newPath);
//   };

//   useEffect(() => {
//     if (!pendingLocale) return;

//     if ((i18n && (i18n as any).isInitialized) || (i18n && (i18n as any).initialized)) {
//       i18n.changeLanguage(pendingLocale).catch(console.error);
//       setPendingLocale(null);
//       return;
//     }

//     const handleInit = () => {
//       i18n.changeLanguage(pendingLocale!).catch(console.error);
//       setPendingLocale(null);
//       i18n.off("initialized", handleInit);
//     };

//     i18n.on("initialized", handleInit);
//     return () => {
//       i18n.off("initialized", handleInit);
//     };
//   }, [pendingLocale, i18n]);
//   const handleSelect = (newLocale: string) => {
//     setLocale(newLocale);
//     setOpen(false);

//     const parts = pathname.split("/").filter(Boolean);
//     if (i18nConfig.locales.includes(parts[0])) {
//       parts[0] = newLocale;
//     } else {
//       parts.unshift(newLocale);
//     }
//     router.push("/" + parts.join("/"));
//   };

//   return (
//     <div className="relative inline-block">
//       <button
//         onClick={() => setOpen(!open)}
//         className="bg-white/10 text-white px-3 py-1 rounded"
//       >
//         {locale.toUpperCase()}
//       </button>

//       {open && (
//         <ul className="absolute mt-1 bg-white/10 text-white rounded shadow-lg w-full">
//           {i18nConfig.locales.map((loc) => (
//             <li
//               key={loc}
//               className="px-3 py-1 cursor-pointer hover:bg-white/20"
//               onClick={() => handleSelect(loc)}
//             >
//               {loc.toUpperCase()}
//             </li>
//           ))}
//         </ul>
//       )}
//     </div>
//     // <select
//     //   onChange={handleChangeLocale}
//     //   value={currentLocale}
//     //   className="bg-white/10 text-white border border-white/30 rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-myOrange"
//     // >
//     //   {i18nConfig.locales.map((loc) => (
//     //     <option key={loc} value={loc} className="bg-white/10 text-white">
//     //       {loc.toUpperCase()}
//     //     </option>
//     //   ))}
//     // </select>
//   );
// }

"use client";
import { useState } from "react";
import i18nConfig from "../i18nConfig";
import { useRouter, usePathname } from "next/navigation";

export default function LocaleSwitcher() {
  const router = useRouter();
  const pathname = usePathname() || "/";
  const [open, setOpen] = useState(false);
  const [locale, setLocale] = useState(i18nConfig.defaultLocale);

  const handleSelect = (newLocale: string) => {
    setLocale(newLocale);
    setOpen(false);

    const parts = pathname.split("/").filter(Boolean);
    if (i18nConfig.locales.includes(parts[0])) {
      parts[0] = newLocale;
    } else {
      parts.unshift(newLocale);
    }
    router.push("/" + parts.join("/"));
  };

  return (
    <div className="relative inline-block">
      <button
        onClick={() => setOpen(!open)}
        className="text-white px-3 py-1 rounded flex items-center transition-all duration-200 ease-in-out hover:bg-white/20"
      >
        {locale.toUpperCase()}
        <span
          className={`mx-2 text-sm transition-transform duration-200 ease-in-out ${
            open ? "rotate-180" : "rotate-0"
          }`}
        >
          ▼
        </span>
      </button>

      {open && (
        <ul className="absolute mt-1 bg-white/10 text-white rounded shadow-lg w-full z-10 transition-all duration-200 ease-in-out">
          {i18nConfig.locales.map((loc) => (
            <li
              key={loc}
              className="px-3 py-1 cursor-pointer hover:bg-white/20 transition-colors duration-200"
              onClick={() => handleSelect(loc)}
            >
              {loc.toUpperCase()}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
