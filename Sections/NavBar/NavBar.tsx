"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTranslation } from "react-i18next";

import AuthModal from "../../app/[locale]/@modal/page";
import LocaleSwitcher from "../../components/LocaleSwitcher";

import i18nConfig from "../../i18nConfig";

interface NavBarProps {
  logoSrc?: string;
  logoAlt?: string;
}

const NavBar = ({
  logoSrc = "/icons/logo.svg",
  logoAlt = "Logo Picture",
}: NavBarProps) => {
  const { t } = useTranslation("navigation");

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<"login" | "signup">("login");
  const [isScrolled, setIsScrolled] = useState(false);

  const pathnameRaw = usePathname() || "/";
  const pathname =
    pathnameRaw.length > 1 && pathnameRaw.endsWith("/")
      ? pathnameRaw.slice(0, -1)
      : pathnameRaw;

  // robust locale detection: check first segment against supported locales
  const firstSegment = pathname.split("/").filter(Boolean)[0] || "";
  const currentLocale = i18nConfig.locales.includes(firstSegment)
    ? firstSegment
    : i18nConfig.defaultLocale;

  // links WITHOUT leading slash — home is empty string
  const links = [
    { label: t("Home"), href: "" },
    { label: t("AboutUs"), href: "about" },
    { label: t("TourPackages"), href: "tours" },
    { label: t("ContactUs"), href: "contact" },
  ];

  const navLinkBaseStyles = `
    relative inline-block py-[2px] px-2 transition-all duration-300
    after:content-[''] after:absolute after:left-1/2 after:bottom-0 after:translate-x-[-50%]
    after:h-[2px] after:transition-all after:duration-300
  `;

  const buildHref = (path: string) => {
    if (!path) return `/${currentLocale}`;
    return `/${currentLocale}/${path}`;
  };

  // check active: exact for home, exact or startsWith for others
  const isActive = (path: string) => {
    const target = buildHref(path);
    if (!path) {
      return (
        pathname === `/${currentLocale}` || pathname === `/${currentLocale}/`
      );
    }
    return pathname === target || pathname.startsWith(target + "/");
  };

  const handleOpenModal = (mode: "login" | "signup") => {
    setAuthMode(mode);
    setIsAuthModalOpen(true);
  };

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`w-full ${
        isScrolled ? "bg-black/40" : "bg-white/20"
      } text-white xl:text-xl/[100%] text-sm whitespace-nowrap font-semibold fixed top-0 left-0 right-0 z-50 py-[20px]`}
    >
      <div className="myContainer">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="relative w-[75px] h-[75px] 2xl:w-[133px] 2xl:h-[130px] shrink-0">
            <Image
              src={logoSrc}
              alt={logoAlt}
              fill
              className="object-contain"
            />
          </div>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center justify-center">
            <ul className="flex space-x-5 xl:space-x-10">
              {links.map((link, index) => {
                const active = isActive(link.href);
                return (
                  <li key={index}>
                    <Link
                      href={buildHref(link.href)}
                      onClick={(e) => {
                        if (active) {
                          e.preventDefault();
                          return;
                        }
                        if (isMobileMenuOpen) setIsMobileMenuOpen(false);
                      }}
                      className={
                        active
                          ? `${navLinkBaseStyles} after:w-4/5 after:bg-myOrange`
                          : `${navLinkBaseStyles} after:w-0 after:bg-transparent hover:after:w-full hover:after:bg-myOrange`
                      }
                      aria-current={active ? "page" : undefined}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center space-x-4">
            <LocaleSwitcher />
            <button
              className="hover:text-myOrange transition-colors px-[10px] py-3"
              onClick={() => handleOpenModal("login")}
            >
              {t("Login")}
            </button>
            <button
              className="bg-myOrange hover:bg-myOrange/80 rounded-[50px] px-6 py-[10px] w-full transition-colors"
              onClick={() => handleOpenModal("signup")}
            >
              {t("SignUp")}
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="hover:text-myOrange p-2"
            >
              {isMobileMenuOpen ? "✖" : "☰"}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-white/40 backdrop-blur-md mt-1 rounded-2xl">
            <div className="px-4 py-6 space-y-4">
              <ul className="flex flex-col space-y-4">
                {links.map((link, index) => {
                  const active = isActive(link.href);
                  return (
                    <li key={index}>
                      <Link
                        href={buildHref(link.href)}
                        onClick={(e) => {
                          if (active) {
                            e.preventDefault();
                            return;
                          }
                          if (isMobileMenuOpen) setIsMobileMenuOpen(false);
                        }}
                        className={
                          active
                            ? `${navLinkBaseStyles} after:w-4/5 after:bg-myOrange`
                            : `${navLinkBaseStyles} after:w-0 after:bg-transparent hover:after:w-full hover:after:bg-myOrange`
                        }
                        aria-current={active ? "page" : undefined}
                      >
                        {link.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>

              <div className="pt-4">
                <LocaleSwitcher />
              </div>

              {/* Mobile Actions */}
              <div className="flex flex-col space-y-3 pt-4">
                <button
                  className="w-full hover:text-myOrange transition-colors px-4 py-2"
                  onClick={() => handleOpenModal("login")}
                >
                  {t("Login")}
                </button>
                <button
                  className="bg-myOrange hover:bg-myOrange/80 rounded-[50px] px-6 py-[10px] w-full transition-colors"
                  onClick={() => handleOpenModal("signup")}
                >
                  {t("SignUp")}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        mode={authMode}
      />
    </nav>
  );
};

export default NavBar;
