export const SITE_CONFIG = {
  brandName: "Kesireddy’s Water Supply",
  shortName: "Kesireddy’s",
  city: "Hyderabad, Telangana",
  proprietor: "Arvind Kesireddy",
  proprietorRole: "Proprietor",
  phones: [
    {
      label: "+91 98480 00001",
      href: "tel:+919848000001",
      note: "Dispatch line 1",
    },
    {
      label: "+91 98480 00002",
      href: "tel:+919848000002",
      note: "Dispatch line 2",
    },
  ],
  serviceSummary: "Commercial water tankers and HMWSSB supply across Hyderabad.",
  tankers: [
    {
      id: "5000",
      capacity: "5,000 L",
      liters: 5000,
      title: "5,000 liter city tanker",
      description:
        "Built for narrow commercial lanes, independent offices, smaller apartments, and HMWSSB-coordinated drops.",
      bestFor: "Offices, clinics, residential buildings",
    },
    {
      id: "10000",
      capacity: "10,000 L",
      liters: 10000,
      title: "10,000 liter bulk tanker",
      description:
        "High-volume steel tank fitted with a discharge hose for large commercial sites, hotels, and construction pours.",
      bestFor: "Apartments, hotels, construction sites",
    },
  ],
  coveragePillars: [
    {
      title: "Commercial sites",
      body: "Reliable water deliveries for offices, apartments, hospitals, hotels, and active construction sites across Hyderabad.",
    },
    {
      title: "HMWSSB support",
      body: "Tankers scheduled smoothly alongside municipal water supply requirements and recurring demand peaks.",
    },
    {
      title: "One-time or recurring",
      body: "Request a single urgent load or set a fixed daily, alternate-day, or weekly delivery schedule.",
    },
  ],
} as const;
