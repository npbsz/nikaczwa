/**
 * ============================================================
 *  NIKA AUTOSERWIS - CONFIGURATION FILE
 *  Edit this file to update business info, hours, and notices.
 * ============================================================
 */
export const config = {

  // ----------------------------------------------------------
  //  VACATION / SPECIAL NOTICE BANNER
  // ----------------------------------------------------------
  vacationNotice: {
    active: true,
    forceClosed: false, // Set true (while active is true) to override the open/closed badge to Closed
    badge: {
      pl: "Komunikat",
      en: "Notice",
      uk: "Повідомлення"
    },
    message: {
      pl: "This website is currently in active development. You may encounter bugs, incomplete features, or placeholder content. The booking form is not yet functional and connected to a dummy email address. Please contact us directly via phone to schedule an appointment.",
      en: "This website is currently in active development. You may encounter bugs, incomplete features, or placeholder content. The booking form is not yet functional and connected to a dummy email address. Please contact us directly via phone to schedule an appointment.",
      uk: "This website is currently in active development. You may encounter bugs, incomplete features, or placeholder content. The booking form is not yet functional and connected to a dummy email address. Please contact us directly via phone to schedule an appointment."
    }
  },

  //  BUSINESS CONTACT & ADDRESS
  business: {
    name: {
      pl: "Nika Autoserwis",
      en: "Nika Auto Repair",
      uk: "Nika Автосервіс"
    },
    tagline: {
      pl: "Warsztat samochodowy w Częstochowie",
      en: "Car repair workshop in Częstochowa",
      uk: "Автосервіс у Ченстохові"
    },
    phone: "+48606791204",
    phoneDisplay: "+48 606 791 204",
    email: "kontakt@nika-autoserwis.pl",
    address: {
      street: "ul. Kiedrzyńska 14",
      postalCode: "42-202",
      city: "Częstochowa",
      full: "ul. Kiedrzyńska 14, 42-202 Częstochowa"
    },
    nip: "9491526086",

    //  OPENING HOURS
    hours: [
      {
        days: { pl: "Poniedziałek - Piątek", 
                en: "Monday - Friday", 
                uk: "Понеділок - П'ятниця" },
        time: "08:00 - 17:00",
        openHour: 8,
        closeHour: 17,
        daysOfWeek: [1, 2, 3, 4, 5]
      },
      {
        days: { pl: "Sobota - Niedziela", 
                en: "Saturday - Sunday", 
                uk: "Субота - Неділя" },
        time: { pl: "Zamknięte", 
                en: "Closed", 
                uk: "Зачинено" },
        openHour: null,
        closeHour: null,
        daysOfWeek: [6, 0]
      }
    ]
  },

 
  //  GOOGLE REVIEWS
  reviews: {
    rating: 4.4,       // 0–5 star rating
    totalCount: 50,    // approximate number of reviews
    reviewUrl: "https://www.google.com/maps/search/?api=1&query=NIKA+wymiana+oleju+mechanika+Cz%C4%99stochowa"
  },

  
  //  INTEGRATIONS
  integrations: {
    mapsDestinationQuery: "50.81929495977339, 19.128152891899784",
    mapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2520.6363495964406!2d19.125681776883184!3d50.81937596073161!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4710b5afb1b83635%3A0x84c0d093dc95d3c5!2sNIKA%20wymiana%20oleju%2C%20mechanika!5e0!3m2!1sde!2sde!4v1792503973581!5m2!1sde!2sde"
  }
};

if (typeof window !== 'undefined') {
  window.NIKA_CONFIG = config;
}

