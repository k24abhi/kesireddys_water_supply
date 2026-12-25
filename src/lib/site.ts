export const SITE_CONFIG = {
  brandName: "Kesireddy’s Water Supply",
  shortName: "Kesireddy’s",
  city: "Hyderabad, Telangana",
  address: "#6-9-51, Shivarampally, Rajendranagar, Rangareddy Dist.",
  hours: "24/7 service",
  waterTypes: "Drinking and bore water",
  proprietor: "Arvind Kesireddy",
  proprietorRole: "Proprietor",
  phones: [
    {
      label: "+91 86861 07127",
      href: "tel:+918686107127",
      note: "Dispatch line 1",
    },
    {
      label: "+91 97047 32135",
      href: "tel:+919704732135",
      note: "Dispatch line 2",
    },
  ],
  serviceSummary:
    "24-hour drinking and bore water tankers for homes, residential complexes, hotels, commercial sites, and HMWSSB supply.",
  tankers: [
    {
      id: "5000",
      capacity: "5 KL",
      liters: 5000,
      title: "5,000 liter tanker",
      description:
        "Drinking and bore water for homes, tight residential lanes, small apartments, and HMWSSB-coordinated drops.",
      bestFor: "Homes, clinics, offices, apartments",
    },
    {
      id: "10000",
      capacity: "10 KL",
      liters: 10000,
      title: "10,000 liter bulk tanker",
      description:
        "High-volume drinking and bore water with discharge hose for residential complexes, hotels, and commercial sites.",
      bestFor: "Residential complexes, hotels, construction sites",
    },
  ],
  coveragePillars: [
    {
      title: "Drinking and bore water",
      body: "24-hour supply for homes, residential complexes, hotels, commercial establishments, and HMWSSB requirements.",
    },
    {
      title: "Fast, reliable delivery",
      body: "Dispatched from Shivarampally, Rajendranagar across Rangareddy and Hyderabad day and night.",
    },
    {
      title: "One-time or recurring",
      body: "Book a single 5 KL or 10 KL load, or set a fixed daily, alternate-day, or weekly delivery schedule.",
    },
  ],
  suppliedFor: [
    {
      icon: "home",
      title: "Homes",
      detail: "Independent houses and villas needing drinking or bore water loads.",
    },
    {
      icon: "apartments",
      title: "Apartments",
      detail: "Residential complexes and gated communities on 5 KL or 10 KL schedules.",
    },
    {
      icon: "hotels",
      title: "Hotels",
      detail: "Daily bulk water deliveries for kitchens, housekeeping, and guest supply.",
    },
    {
      icon: "commercial",
      title: "Commercial and HMWSSB",
      detail: "Offices, hospitals, construction sites, and municipal-coordinated drops.",
    },
  ],
} as const;
