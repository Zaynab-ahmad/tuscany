"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import { useTranslation } from "react-i18next";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  mode: "login" | "signup";
}

const AuthModal = ({ isOpen, onClose, mode }: AuthModalProps) => {
  const { t } = useTranslation("authModal"); // <- نضيف namespace
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [authMode, setAuthMode] = useState<"login" | "signup">("login");
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    setAuthMode(mode);
  }, [mode]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    if (isOpen) {
      document.addEventListener("keydown", handleEscape);
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "unset";
    };
  }, [isOpen, onClose]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    onClose();
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center">
      <div className="absolute inset-0 bg-foreground/80" onClick={onClose} />

      <div className="relative bg-white text-foreground rounded-3xl animate-scale-in py-5 px-7 xl:py-8 xl:px-10 xl:space-y-4 space-y-2 text-xs sm:text-sm xl:text-base">
        <div className="flex items-center justify-between">
          <h2 className="text-base sm:text-lg xl:text-xl font-bold text-foreground">
            {authMode === "login" ? t("loginTitle") : t("signupTitle")}
          </h2>
          <button
            onClick={onClose}
            className="text-foreground hover:text-foreground/80 transition-colors"
          >
            <Image
              src="/icons/form-close.svg"
              alt="close"
              width={20}
              height={20}
            />
          </button>
        </div>

        <form
          onSubmit={handleSubmit}
          className="text-foreground/70 space-y-2 sm:space-y-2 xl:space-y-3 w-full shrink-0"
        >
          {authMode === "signup" && (
            <div className="flex flex-col space-y-1 sm:space-y-1 xl:space-y-2">
              <label
                htmlFor="name"
                className="text-xs sm:text-sm xl:text-base font-semibold"
              >
                {t("nameLabel")}
              </label>
              <input
                id="name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder={t("namePlaceholder")}
                required
                className="flex w-full rounded-lg border border-foreground/20 px-2 sm:px-3 xl:px-4 py-1.5 sm:py-2 xl:py-3 placeholder:text-[10px] sm:placeholder:text-xs xl:placeholder:text-sm focus:outline-none focus:ring-2 focus:ring-myOrange"
              />
            </div>
          )}

          <div className="flex flex-col space-y-1 sm:space-y-1 xl:space-y-2">
            <label
              htmlFor="email"
              className="text-xs sm:text-sm xl:text-base font-semibold"
            >
              {t("emailLabel")}
            </label>
            <input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleInputChange}
              placeholder={t("emailPlaceholder")}
              required
              className="flex w-full rounded-lg border border-foreground/20 px-2 sm:px-3 xl:px-4 py-1.5 sm:py-2 xl:py-3 placeholder:text-[10px] sm:placeholder:text-xs xl:placeholder:text-sm focus:outline-none focus:ring-2 focus:ring-myOrange"
            />
          </div>

          <div className="space-y-1 relative">
            <label
              htmlFor="password"
              className="text-xs sm:text-sm xl:text-base font-semibold"
            >
              {t("passwordLabel")}
            </label>
            <input
              id="password"
              name="password"
              type={showPassword ? "text" : "password"}
              autoComplete="new-password"
              value={formData.password}
              onChange={handleInputChange}
              placeholder={
                authMode === "login"
                  ? t("passwordLoginPlaceholder")
                  : t("passwordSignupPlaceholder")
              }
              required
              className="flex w-full rounded-lg border border-foreground/20 px-2 sm:px-3 xl:px-4 py-1.5 sm:py-2 xl:py-3 placeholder:text-[10px] sm:placeholder:text-xs xl:placeholder:text-sm focus:outline-none focus:ring-2 focus:ring-myOrange"
            />
          </div>

          {authMode === "login" ? (
            <a className="text-[9px] sm:text-[10px] xl:text-xs text-end block hover:underline cursor-pointer">
              {t("forgotPassword")}
            </a>
          ) : (
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="agree"
                name="agree"
                required
                className="accent-myOrange w-3 h-3 sm:w-3.5 sm:h-3.5 xl:w-4 xl:h-4"
              />
              <label
                htmlFor="agree"
                className="text-[9px] sm:text-[10px] xl:text-xs"
              >
                {t("agreeText")}
              </label>
            </div>
          )}

          <button
            type="submit"
            className="w-full py-1 sm:py-1.5 xl:py-2.5 px-3 sm:px-4 xl:px-6 bg-myOrange hover:bg-myOrange/90 text-white text-xs sm:text-sm xl:text-base font-semibold rounded-[50px] transition-colors focus:outline-none focus:ring-2 focus:ring-myOrange focus:ring-offset-2"
          >
            {authMode === "login" ? t("loginButton") : t("signupButton")}
          </button>

          <p className="text-center text-foreground/50 text-[10px] sm:text-xs xl:text-sm">
            {t("or")}
          </p>

          <button
            type="button"
            className="w-full flex items-center gap-2 sm:gap-3 py-1 sm:py-1.5 xl:py-2.5 px-3 sm:px-4 xl:px-6 font-semibold rounded-[50px] border border-foreground/20 transition-colors focus:outline-none focus:ring-2 focus:ring-myOrange"
          >
            <Image
              src="/icons/google.svg"
              alt="google icon"
              className="self-start"
              width={20}
              height={20}
            />
            <span className="self-center text-foreground/50 text-[10px] sm:text-xs xl:text-sm">
              {authMode === "login" ? t("loginGoogle") : t("signupGoogle")}
            </span>
          </button>

          <p className="text-center text-[9px] sm:text-[10px] xl:text-xs">
            {authMode === "login" ? (
              <>
                {t("noAccount")}{" "}
                <button
                  type="button"
                  onClick={() => setAuthMode("signup")}
                  className="text-myOrange"
                >
                  {t("signup")}
                </button>
              </>
            ) : (
              <>
                {t("haveAccount")}{" "}
                <button
                  type="button"
                  onClick={() => setAuthMode("login")}
                  className="text-myOrange"
                >
                  {t("login")}
                </button>
              </>
            )}
          </p>
        </form>
      </div>
    </div>
  );
};

export default AuthModal;
