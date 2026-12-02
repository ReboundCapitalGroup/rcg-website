import type { ReactNode } from 'react'
import AttributionTracker from '@/components/AttributionTracker'
import Analytics from '@/components/Analytics'
import MobileCallBar from '@/components/MobileCallBar'
import HomeHeader from '@/components/home/HomeHeader'
import HomeFooter from '@/components/home/HomeFooter'
import type { Lang } from '@/lib/i18n'
import Hreflang from '@/components/Hreflang'
import ScrollTop from '@/components/ScrollTop'

const organizationSchema = (lang: Lang) => ({
  '@context': 'https://schema.org',
  '@type': 'FinancialService',
  '@id': 'https://reboundcapitalgroup.com/#organization',
  name: 'Rebound Capital Group LLC',
  legalName: 'Rebound Capital Group LLC',
  alternateName: ['Rebound Capital Group', 'RCG'],
  foundingDate: '2023',
  founder: { '@id': 'https://reboundcapitalgroup.com/about#raul-ibanez' },
  url: 'https://reboundcapitalgroup.com',
  logo: 'https://reboundcapitalgroup.com/rcg-logo.png',
  description: lang === 'es'
    ? 'Rebound Capital Group ayuda a propietarios, familias, herederos y negocios en todo el país a recuperar fondos excedentes de ejecuciones hipotecarias y ventas por impuestos, propiedad no reclamada y otro dinero no reclamado, y ofrece ayuda con ejecuciones hipotecarias. Los reclamos se presentan a través de nuestra red de abogados con licencia en el estado donde se encuentran los fondos.'
    : 'Rebound Capital Group helps homeowners, families, heirs and businesses nationwide recover surplus funds from foreclosure and tax deed sales, excess proceeds, unclaimed property and other unclaimed money, and offers foreclosure help. Claims are filed through our network of licensed attorneys in the state where the funds are held.',
  telephone: '+1-305-563-4920',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Miami Beach',
    addressRegion: 'FL',
    addressCountry: 'US',
  },
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: '+1-305-563-4920',
    contactType: 'customer service',
    url: lang === 'es' ? 'https://reboundcapitalgroup.com/es/contacto' : 'https://reboundcapitalgroup.com/contact',
    availableLanguage: ['English', 'Spanish'],
    areaServed: 'US',
    hoursAvailable: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      opens: '00:00',
      closes: '23:59',
    },
  },
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    opens: '00:00',
    closes: '23:59',
  },
  sameAs: [
    'https://www.instagram.com/Reboundcapitalgroup/',
    'https://m.facebook.com/61563151283466/',
    'https://www.linkedin.com/company/reboundcapitalgroup',
    'https://x.com/reboundcapitalg',
    'https://www.tiktok.com/@reboundcapitalgroup',
    'https://www.reddit.com/user/ReboundCapitalGroup/',
    'https://www.bbb.org/us/fl/miami-beach/profile/financial-consultants/rebound-capital-group-0633-92041559',
    'https://www.google.com/search?kgmid=/g/11w58_jbqt',
    'https://www.crunchbase.com/organization/rebound-capital-group',
    'https://www.wikidata.org/wiki/Q142354707',
  ],
  areaServed: { '@type': 'Country', name: 'United States' },
  knowsAbout: ['Surplus funds recovery', 'Foreclosure surplus funds', 'Tax deed surplus funds', 'Excess proceeds', 'Overages', 'Unclaimed property', 'Unclaimed money', 'Unclaimed funds', 'Foreclosure help', 'Estate and heir claims'],
  serviceType: [
    'Surplus Funds Recovery',
    'Foreclosure Surplus Recovery',
    'Tax Deed Overage Recovery',
    'Unclaimed Property Recovery',
    'Estate Recovery',
    'Excess Proceeds Recovery',
  ],
})

const websiteSchema = (lang: Lang) => ({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': 'https://reboundcapitalgroup.com/#website',
  url: 'https://reboundcapitalgroup.com',
  name: 'Rebound Capital Group',
  description: lang === 'es' ? 'Ayuda con ejecución hipotecaria y recuperación de fondos excedentes en todo el país' : 'Foreclosure help and surplus funds recovery nationwide',
  publisher: {
    '@id': 'https://reboundcapitalgroup.com/#organization',
  },
  inLanguage: lang === 'es' ? 'es-US' : 'en-US',
})


/** The shared html/body for both language root layouts. */
export default function SiteDocument({ lang, children }: { lang: Lang; children: ReactNode }) {
  return (
    <html lang={lang} data-scroll-behavior="smooth">
      <head>
        <meta name="theme-color" content="#0d1322" />
        {/* Fonts are self-hosted (see app/fonts.css). Preload only the headline font; the rest load right after from fonts.css. */}
        <link rel="preload" href="/fonts/instrument-serif-400.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/instrument-serif-400-italic.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema(lang)) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema(lang)) }} />
      </head>
      <body>
        <Hreflang />
        <ScrollTop />
        <AttributionTracker />
        <Analytics />
        <HomeHeader />
        <main>{children}</main>
        <HomeFooter lang={lang} />
        <MobileCallBar lang={lang} />
      </body>
    </html>
  )
}
