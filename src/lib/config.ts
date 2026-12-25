// Central site config — no database, no env vars required.

export const TELEGRAM_URL = "https://t.me/Apforuzbekistan";

// GoatCounter analytics site code — the subdomain you register at goatcounter.com
// (i.e. https://<code>.goatcounter.com). Leave empty to disable analytics.
export const GOATCOUNTER_CODE = "innovativecentre-ap";

export const CONTACT = {
  phone: "+998 55 701 01 06",
  phoneHref: "tel:+998557010106",
  email: "ap@innovativecentre.org",
  emailHref: "mailto:ap@innovativecentre.org",
} as const;

// AP exam centre identity + test venue.
export const CENTRE = {
  code: "788001",
  city: "Samarkand",
  addressLine: "Gagarin street 95A",
  fullAddress: "Gagarin street 95A, Samarkand city, Uzbekistan",
  postalCode: "140100",
  mapsUrl: "https://maps.google.com/?q=Gagarin+street+95A+Samarkand",
  // Free Google Maps embed (no API key). Swap the q= value for exact lat,lng if needed.
  mapEmbedUrl:
    "https://maps.google.com/maps?q=Gagarin%20street%2095A%2C%20Samarkand%2C%20Uzbekistan&z=16&output=embed",
} as const;

// Last moment of each registration deadline, Tashkent time.
export const REGISTRATION_DEADLINES = {
  standard: "2026-11-13T23:59:59+05:00",
  late: "2027-03-12T23:59:59+05:00",
} as const;
