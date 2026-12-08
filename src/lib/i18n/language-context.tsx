"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from 'react'

export type Language = 'en' | 'de' | 'nl' | 'fr' | 'es' | 'hu' | 'ro' | 'sv'

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
}

const translations = {
  en: {
    dashboard: 'Dashboard',
    settings: 'Settings',
    datasets: 'Datasets',
    reports: 'Reports',
    loading: 'Loading...',
    partnerProgram: 'Partner Program',
    subtitle: "Let's build better business insight together.",
    description: "Apply to introduce UseClevr to your customers. No customer account is required.",
    partnerCategory: 'Partner Category',
    fullName: 'Full Name',
    businessEmail: 'Business Email',
    country: 'Country',
    countryHint: '(e.g. DE)',
    companyName: 'Company Name',
    companyNameHint: 'Required if you represent an existing company',
    privacyPolicy: 'Privacy Policy',
    privacyConsent: 'I agree to the Privacy Policy',
    submitApplication: 'Submit Application',
    thankYou: 'Thank You',
    applicationSubmitted: 'Application submitted successfully',
    or: 'or',
    error: 'Application failed. Please try again.',
  },
  de: {
    dashboard: 'Dashboard',
    settings: 'Einstellungen',
    datasets: 'Datensätze',
    reports: 'Berichte',
    loading: 'Wird geladen...',
    partnerProgram: 'Partnerprogramm',
    subtitle: 'Lassen Sie uns gemeinsam bessere Geschäfts insights aufbauen.',
    description: 'Bewerben Sie sich, um UseClevr Ihren Kunden vorzustellen. Für die Bewerbung ist kein Kundenkonto erforderlich.',
    partnerCategory: 'Partnerkategorie',
    fullName: 'Vollständiger Name',
    businessEmail: 'Firmen-E-Mail',
    country: 'Land',
    countryHint: '(z. B. DE)',
    companyName: 'Firmenname',
    companyNameHint: 'Erforderlich, wenn Sie Unternehmen repräsentieren',
    privacyPolicy: 'Datenschutzrichtlinie',
    privacyConsent: 'Ich stimme der Datenschutzrichtlinie zu',
    submitApplication: 'Bewerbung.senden',
    thankYou: 'Vielen Dank',
    applicationSubmitted: 'Bewerbung erfolgreich eingereicht',
    or: 'oder',
    error: 'Bewerbung fehlgeschlagen. Bitte versuchen Sie erneut.',
  },
  nl: {
    dashboard: 'Dashboard',
    settings: 'Instellingen',
    datasets: 'Datasets',
    reports: 'Rapporten',
    loading: 'Laden...',
    partnerProgram: 'Partnerprogramma',
    subtitle: 'Laten we samen beter bedrijfsinformatie bouwen',
    description: 'Solliciteer om UseClevr aan uw klanten voor te stellen. Voor de aanvraag is geen klantenaccount vereist',
    partnerCategory: 'Partnercategorie',
    fullName: 'Volledige naam',
    businessEmail: 'Zakelijk e-mailadres',
    country: 'Land',
    countryHint: '(bijv. NL)',
    companyName: 'Bedrijfsnaam',
    companyNameHint: 'Vereist als u een bestaand bedrijf vertegenwoordigt',
    privacyPolicy: 'Privacybeleid',
    privacyConsent: 'Ik ga akkoord met het privacybeleid',
    submitApplication: 'Aanvraag indienen',
    thankYou: 'Bedankt',
    applicationSubmitted: 'Aanvraag succesvol ingediend',
    or: 'of',
    error: 'Aanvraag mislukt. Probeer opnieuw.',
  },
  fr: {
    dashboard: 'Tableau de bord',
    settings: 'Paramètres',
    datasets: 'Jeux de données',
    reports: 'Rapports',
    loading: 'Chargement...',
    partnerProgram: 'Programme partenaire',
    subtitle: 'Construisons ensemble de meilleures informations commerciales',
    description: 'Postulez pour présenter UseClevr à vos clients. Aucun compte client n\'est requis',
    partnerCategory: 'Catégorie partenaire',
    fullName: 'Nom complet',
    businessEmail: 'Email professionnel',
    country: 'Pays',
    countryHint: '(ex. FR)',
    companyName: 'Nom de l\'entreprise',
    companyNameHint: 'Requis si vous représentez une entreprise existante',
    privacyPolicy: "Politique de confidentialité",
    privacyConsent: 'J\'accepte la politique de confidentialité',
    submitApplication: 'Soumettre la demande',
    thankYou: 'Merci',
    applicationSubmitted: 'Demande soumise avec succès',
    or: 'ou',
    error: 'La demande a échoué. Veuillez réessayer',
  },
  es: {
    dashboard: 'Panel de control',
    settings: 'Configuración',
    datasets: 'Datasets',
    reports: 'Informes',
    loading: 'Cargando...',
    partnerProgram: 'Programa de socio',
    subtitle: 'Construyamos juntos mejores insights comerciales',
    description: 'Solicite para presentar UseClevr a sus clientes. No se requiere cuenta de cliente',
    partnerCategory: 'Categoría de socio',
    fullName: 'Nombre completo',
    businessEmail: 'Correo corporativo',
    country: 'País',
    countryHint: '(ej. ES)',
    companyName: 'Nombre de la empresa',
    companyNameHint: 'Requerido si representa una empresa existente',
    privacyPolicy: 'Política de privacidad',
    privacyConsent: 'Acepto la política de privacidad',
    submitApplication: 'Enviar solicitud',
    thankYou: 'Gracias',
    applicationSubmitted: 'Solicitud enviada correctamente',
    or: 'o',
    error: 'La solicitud ha fallado. Inténtelo nuevamente',
  },
  hu: {
    dashboard: 'Irányítópult',
    settings: 'Beállítások',
    datasets: 'Adatkészletek',
    reports: 'Jelentések',
    loading: 'Betöltés...',
    partnerProgram: 'Partnervégzség',
    subtitle: 'Összefognak, a better business insights, a Feladat alatt.',
    description: 'Bemutató, vállalati ügyfélkonsultáció. Az ügyfélilev nem kalkulál. Talált egy partner.',
    partnerCategory: 'Partner kategória',
    fullName: 'Teljes végnév',
    businessEmail: 'Hivatalos e-mail cím',
    country: 'Ország',
    countryHint: '(távérzékelő)',
    companyName: 'Vállalat',
    companyNameHint: 'A base nem kalkulál',
    privacyPolicy: 'Adatsovariánz',
    privacyConsent: 'Elolvastam',
    submitApplication: 'Jelentkezésclose gold',
    thankYou: 'Kösz.',
    applicationSubmitted: 'Jelentkezés küldtük',
    or: 'vagy',  
    error: 'Jelentkezési ellentét. Próbáld újra',
  },
  ro: {
    dashboard: 'Tablou de bord',
    settings: 'Setări',
    datasets: 'Seturi de date',
    reports: 'Rapoarte',
    loading: 'Se încarcă...',
    partnerProgram: 'Program Partner',
    subtitle: 'Construirov tek, un intelligence de business mai bună',
    description: 'Application pentru a introduce into clients to. Account nu este necesar',
    partnerCategory: 'Categorie partener',
    fullName: 'Nume complet',
    businessEmail: 'Email profesional',
    country: 'Țară',
    countryHint: '(ex. RO)',
    companyName: 'Numele companiei',
    companyNameHint: 'Necesară dacă reprezentați o companie existentă',
    privacyPolicy: 'Politica de confidențialitate',
    privacyConsent: 'Aetas politic de confidențialitate',
    submitApplication: 'Trimiteți cererea',
    thankYou: 'Mulțumesc',
    applicationSubmitted: 'Cerere trimisă cu succes',
    or: 'sau',
    error: 'Cererea a eșuat. Încercați din nou',
  },
  sv: {
    dashboard: 'Instrumentpanel',
    settings: 'Inställningar',
    datasets: 'Datasets',
    reports: 'Rapporter',
    loading: 'Laddar...',
    partnerProgram: 'Partnerprogram',
    subtitle: 'Vi jämför samman bättre företagsinsikter',
    description: 'Ansök för att presentera UseClevr för dina kunder. Användarkonto krävs inte',
    partnerCategory: 'Partnerkategori',
    fullName: 'Fullständigt namn',
    businessEmail: 'Företags-e-post',
    country: 'Land',
    countryHint: '(t.ex. SV)',
    companyName: 'Företagsnamn',
    companyNameHint: 'Krävs om du representerar ett befintligt företag',
    privacyPolicy: 'Integritetspolicy',
     privacyConsent: 'Jag godkänner integritetspolicyn',
     submitApplication: 'Skicka ansökan',
     thankYou: 'Tack',
     applicationSubmitted: 'Ansökan skickad',
     or: 'eller',
     error: 'Ansökan misslyckades. Försök igen',
   }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('en')

  useEffect(() => {
    const saved = localStorage.getItem('useclevr-lang') as Language
    if (saved && ['en', 'de', 'nl', 'fr', 'es', 'hu', 'ro', 'sv'].includes(saved)) {
      setLanguage(saved)
    }
  }, [])

  const handleSetLanguage = (lang: Language) => {
    setLanguage(lang)
    localStorage.setItem('useclevr-lang', lang)
  }

  const t = (key: string): string => {
    return translations[language]?.[key as keyof typeof translations.en] || translations.en[key as keyof typeof translations.en] || key
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage: handleSetLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider')
  }
  return context
}
