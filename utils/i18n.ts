import { useRouter } from 'next/router'
import en from '../locales/en/common.json'
import tr from '../locales/tr/common.json'
import de from '../locales/de/common.json'
import ru from '../locales/ru/common.json'
import es from '../locales/es/common.json'
import fr from '../locales/fr/common.json'

const translations: Record<string, Record<string, string>> = {
  en,
  tr,
  de,
  ru,
  es,
  fr,
}

export function useTranslation() {
  const { locale } = useRouter()
  const t = (key: string) => {
    const lang = locale && translations[locale] ? locale : 'en'
    return translations[lang][key] || translations['en'][key] || key
  }
  return { t, locale }
} 