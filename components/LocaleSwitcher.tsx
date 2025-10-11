"use client";
import { useState, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import i18nConfig from "../i18nConfig";

export default function LocaleSwitcher() {
  const router = useRouter();
  const pathname = usePathname() || "/";
  const [open, setOpen] = useState(false);
  const [locale, setLocale] = useState(i18nConfig.defaultLocale);

  // 🔹 عند تحميل الصفحة، نكتشف اللغة الحالية من الرابط
  useEffect(() => {
    const parts = pathname.split("/").filter(Boolean);
    const current = i18nConfig.locales.includes(parts[0])
      ? parts[0]
      : i18nConfig.defaultLocale;
    setLocale(current);
  }, [pathname]);

  const handleSelect = (newLocale: string) => {
    setLocale(newLocale);
    setOpen(false);

    // تحديث المسار باللوكيشن الجديد
    const parts = pathname.split("/").filter(Boolean);
    if (i18nConfig.locales.includes(parts[0])) {
      parts[0] = newLocale;
    } else {
      parts.unshift(newLocale);
    }

    const newPath = "/" + parts.join("/");
    router.push(newPath);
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
        <ul className="absolute mt-1 bg-white/10 text-white rounded shadow-lg w-full z-10 transition-all duration-200 ease-in-out backdrop-blur-md border border-white/20">
          {i18nConfig.locales.map((loc) => (
            <li
              key={loc}
              className={`px-3 py-1 cursor-pointer transition-colors duration-200 ${
                locale === loc
                  ? "bg-white/20 font-semibold"
                  : "hover:bg-white/20"
              }`}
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
