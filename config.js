/* =========================================================================
   THE HIGH LANE CLUB — CONCEPT SITE CONFIG
   -------------------------------------------------------------------------
   Design concept prepared by The Switchboard Company.
   Every editable value lives here. The booking buttons currently open an
   in-page preview scheduler; going live means dropping in the real booking
   URL and nothing else on the site has to change.
   ========================================================================= */

window.SITE_CONFIG = {

  brand: {
    name: "The High Lane Club",
    shortName: "HL",
    tagline: "A Family Club in North Haven",
  },

  contact: {
    venueName: "The High Lane Club",
    address: "40 High Lane, North Haven, CT 06473",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=The+High+Lane+Club+North+Haven+CT",
    phone: "203-248-2203",
    phoneHref: "tel:+12032482203",
    email: "office@highlaneclub.com",
  },

  booking: {
    court: {
      type: "embed",
      demo: true,
      embedUrl: "https://book.high-lane-club.example/schedule",
      title: "Book a Court",
      subtitle: "Pick a time that works. Confirmed in a couple of taps.",
      services: [{"name": "Tennis court", "meta": "60 min \u00b7 singles or doubles"}, {"name": "Pickleball court", "meta": "60 min \u00b7 up to 4"}, {"name": "Swim lane", "meta": "45 min \u00b7 lap swim"}],
      fallbackEmail: {
        to: "office@highlaneclub.com",
        subject: "Book a Court",
        body: "Hi The High Lane Club,\n\nI'd like to book. Here are my details:\n\n- Name:\n- Adult or junior:\n- Level:\n- Preferred days & times:\n\nThank you!",
      },
    },

    pickleball: {
      type: "embed",
      demo: true,
      embedUrl: "https://book.high-lane-club.example/schedule",
      title: "Pickleball Play",
      subtitle: "Pick a time that works. Confirmed in a couple of taps.",
      services: [{"name": "Tennis court", "meta": "60 min \u00b7 singles or doubles"}, {"name": "Pickleball court", "meta": "60 min \u00b7 up to 4"}, {"name": "Swim lane", "meta": "45 min \u00b7 lap swim"}],
      fallbackEmail: {
        to: "office@highlaneclub.com",
        subject: "Pickleball Play",
        body: "Hi,\n\nI'd like to register for Pickleball Play.\n\nThank you!",
      },
    },

    swim: {
      type: "embed",
      demo: true,
      embedUrl: "https://book.high-lane-club.example/schedule",
      title: "Swim Programs",
      subtitle: "Pick a time that works. Confirmed in a couple of taps.",
      services: [{"name": "Tennis court", "meta": "60 min \u00b7 singles or doubles"}, {"name": "Pickleball court", "meta": "60 min \u00b7 up to 4"}, {"name": "Swim lane", "meta": "45 min \u00b7 lap swim"}],
      fallbackEmail: {
        to: "office@highlaneclub.com",
        subject: "Swim Programs",
        body: "Hi,\n\nI'd like to register for Swim Programs.\n\nThank you!",
      },
    },

    dive: {
      type: "embed",
      demo: true,
      embedUrl: "https://book.high-lane-club.example/schedule",
      title: "Team Info",
      subtitle: "Pick a time that works. Confirmed in a couple of taps.",
      services: [{"name": "Tennis court", "meta": "60 min \u00b7 singles or doubles"}, {"name": "Pickleball court", "meta": "60 min \u00b7 up to 4"}, {"name": "Swim lane", "meta": "45 min \u00b7 lap swim"}],
      fallbackEmail: {
        to: "office@highlaneclub.com",
        subject: "Team Info",
        body: "Hi,\n\nI'd like to register for Team Info.\n\nThank you!",
      },
    },

    secondary: {
      type: "embed",
      demo: true,
      embedUrl: "https://book.high-lane-club.example/schedule",
      title: "Come See the Club",
      subtitle: "Have a look around, meet whoever is on that day, and decide from there. No pressure either way.",
      services: [{"name": "Tennis court", "meta": "60 min \u00b7 singles or doubles"}, {"name": "Pickleball court", "meta": "60 min \u00b7 up to 4"}, {"name": "Swim lane", "meta": "45 min \u00b7 lap swim"}],
      fallbackEmail: {
        to: "office@highlaneclub.com",
        subject: "Come See the Club",
        body: "Hi The High Lane Club,\n\nI'm interested in Come See the Club.\n\nThank you!",
      },
    },
  },
};
