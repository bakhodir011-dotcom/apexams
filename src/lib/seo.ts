import type { Metadata } from "next";
import { locales, defaultLocale, type Locale } from "@/i18n/config";
import { CONTACT, CENTRE, TELEGRAM_URL } from "@/lib/config";
import type { ApSubject } from "@/lib/apSubjects";

export const SITE_URL = "https://ap.innovativecentre.org";

/**
 * Build per-page hreflang alternates + canonical for Next metadata.
 * `path` is everything after the locale segment, e.g. "" (home) or
 * "/subjects/calculus-bc". A trailing slash is enforced to match the
 * statically-exported (trailingSlash: true) URLs.
 */
export function localeAlternates(
  locale: Locale,
  path = ""
): { canonical: string; languages: Record<string, string> } {
  const norm = path ? (path.endsWith("/") ? path : `${path}/`) : "/";
  const languages: Record<string, string> = {};
  for (const l of locales) languages[l] = `${SITE_URL}/${l}${norm}`;
  languages["x-default"] = `${SITE_URL}/${defaultLocale}${norm}`;
  return { canonical: `${SITE_URL}/${locale}${norm}`, languages };
}

/** Title, description, hreflang and share preview for one page in one language. */
export function pageMetadata(locale: Locale, path: string, title: string, description: string): Metadata {
  const alternates = localeAlternates(locale, path);
  const images = [{ url: `${SITE_URL}/og/${locale}.png`, width: 1200, height: 630, alt: title }];
  return {
    title,
    description,
    alternates,
    openGraph: { title, description, url: alternates.canonical, siteName: "AP Exams · Innovative Centre", type: "website", images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

/** EducationalOrganization schema for the exam centre (site-wide). */
export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: "Innovative Centre",
    alternateName: "Innovative Centre — AP Exam Centre",
    url: SITE_URL,
    logo: `${SITE_URL}/logos/innovative-centre.png`,
    description:
      "Authorised centre for College Board Advanced Placement (AP) exams in Samarkand, Uzbekistan, offering 27 AP subjects.",
    telephone: CONTACT.phone,
    email: CONTACT.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: CENTRE.addressLine,
      addressLocality: CENTRE.city,
      postalCode: CENTRE.postalCode,
      addressCountry: "UZ",
    },
    areaServed: "UZ",
    sameAs: [TELEGRAM_URL],
  };
}

/** Course schema for a single AP subject. */
export function courseJsonLd(subject: ApSubject, locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "Course",
    name: subject.name,
    description: subject.description[locale],
    url: `${SITE_URL}/${locale}/subjects/${subject.slug}/`,
    inLanguage: locale,
    provider: {
      "@type": "EducationalOrganization",
      name: "Innovative Centre",
      url: SITE_URL,
    },
  };
}
