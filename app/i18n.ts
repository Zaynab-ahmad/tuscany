// app/i18n.ts (أو المسار عندك)
import { Resource, createInstance, i18n } from "i18next";
import { initReactI18next } from "react-i18next/initReactI18next";
import i18nConfig from "../i18nConfig";

async function loadNamespaceJson(locale: string, ns: string) {
  try {
    // dynamic import - bundler/next will include JSON files
    const mod = await import(`../locales/${locale}/${ns}.json`);
    return mod.default ?? mod;
  } catch (e) {
    // fallback empty object if not found
    console.warn(`i18n: failed to load ${locale}/${ns}.json`, e);
    return {};
  }
}

export default async function initializeTranslations(
  locale: string,
  namespaces: string[],
  i18nInstance?: i18n,
  resources?: Resource
) {
  // if resources provided externally, use it; otherwise build from filesystem
  if (!resources) {
    const localeResources: Record<string, any> = {};
    for (const ns of namespaces) {
      localeResources[ns] = await loadNamespaceJson(locale, ns);
    }
    resources = { [locale]: localeResources } as Resource;
  }

  i18nInstance = i18nInstance || createInstance();
  i18nInstance.use(initReactI18next);

  await i18nInstance.init({
    lng: locale,
    resources,
    fallbackLng: i18nConfig.defaultLocale,
    supportedLngs: i18nConfig.locales,
    ns: namespaces,
    defaultNS: namespaces[0],
    fallbackNS: namespaces[0],
    preload: [],
    interpolation: { escapeValue: false },
    react: { useSuspense: false },
  });

  return {
    i18n: i18nInstance,
    resources: i18nInstance.services.resourceStore.data,
    t: i18nInstance.t,
  };
}
