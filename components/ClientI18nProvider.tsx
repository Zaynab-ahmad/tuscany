"use client";
import { ReactNode, useEffect, useRef, useState } from "react";
import { I18nextProvider, initReactI18next } from "react-i18next";
import i18next, { i18n as I18nType } from "i18next";

type Props = { children: ReactNode; resources: any; locale: string; };

let _i18nInstance: I18nType | null = null;
function getI18nInstance() {
  if (!_i18nInstance) {
    _i18nInstance = i18next.createInstance();
    _i18nInstance.use(initReactI18next);
  }
  return _i18nInstance;
}

export function ClientI18nProvider({ children, resources, locale }: Props) {
  const i18n = getI18nInstance();
  const [ready, setReady] = useState(false);
  const resourcesRef = useRef(resources);

  useEffect(() => {
    resourcesRef.current = resources;
    let mounted = true;

    const init = async () => {
      const localeResources = resourcesRef.current?.[locale] ?? {};
      const namespaces = Object.keys(localeResources);

      if (!i18n.isInitialized) {
        await i18n.init({
          resources: resourcesRef.current,
          lng: locale,
          ns: namespaces.length ? namespaces : undefined,
          defaultNS: namespaces.length ? namespaces[0] : undefined,
          interpolation: { escapeValue: false },
          react: { useSuspense: false },
        });
      } else {
        namespaces.forEach((ns) => {
          const bundle = localeResources[ns];
          if (i18n.hasResourceBundle(locale, ns)) {
            try { i18n.removeResourceBundle(locale, ns); } catch {}
          }
          i18n.addResourceBundle(locale, ns, bundle, true, true);
        });
        await i18n.changeLanguage(locale).catch(console.error);
      }

      if (mounted) setReady(true);
    };

    init();
    return () => { mounted = false; };
  }, [i18n, locale, resources]);

  if (!ready) return null;
  return <I18nextProvider i18n={i18n}>{children}</I18nextProvider>;
}

export default ClientI18nProvider;
