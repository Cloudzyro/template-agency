// Studio details, menu and footer. Edit this file to make the site yours.

export const site = {
  name: "Plumbline",
  legalName: "Plumbline Studio Ltd",
  tagline: "Brand and product design studio in Sheffield",
  description:
    "Plumbline is a brand and product design studio in Sheffield. We design identities, packaging, wayfinding and digital products for businesses and public organisations across the North.",
  // Used for the sitemap, canonical links and social previews.
  // Set NEXT_PUBLIC_SITE_URL in your environment, or change the fallback.
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://example.com").replace(/\/$/, ""),
  email: "hello@plumbline.example",
  phone: "0114 496 0148",
  address: {
    street: "Third floor, Furnace Yard, 41 Alma Street",
    city: "Sheffield",
    region: "South Yorkshire",
    postal: "S3 8SA",
  },
  hours: "Monday to Friday, 9am to 6pm",
  nav: [
    { label: "Work", href: "/work/" },
    { label: "Services", href: "/services/" },
    { label: "Studio", href: "/studio/" },
  ],
  cta: { label: "Start a project", href: "/contact/" },
  social: [
    { label: "Instagram", href: "https://instagram.com/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/" },
    { label: "Dribbble", href: "https://dribbble.com/" },
  ],
};

export const home = {
  headline: "Identities, packaging and apps that hold up in the real world",
  intro:
    "Plumbline is a studio of eleven designers and engineers in Sheffield. We work with businesses and public organisations across the North on the things people hold, read on a wall and use every day.",
  primary: { label: "See the work", href: "/work/" },
  secondary: { label: "How we work", href: "/services/#process" },
  // The project shown next to the headline (a slug from data/work.ts).
  heroProject: "kettle-bay-ferries",
  selectedTitle: "Selected work",
  servicesTitle: "What we do",
  processTitle: "How a project runs",
  clientsTitle: "Clients since 2014",
  teamTitle: "The studio",
  teamText:
    "Designers, writers and engineers who sit at one long table. The people who pitch your project are the people who make it.",
  contactTitle: "Tell us what you're making",
  contactText:
    "Send a short brief and we'll reply within two working days with questions, a rough timeline and who would work on it.",
};

// Options on the project brief form (contact page).
export const brief = {
  title: "Tell us about your project",
  intro:
    "A few lines is enough. We read every brief ourselves and reply within two working days with questions, a rough timeline and who would work on it.",
  services: ["Brand identity", "Packaging", "Wayfinding and signs", "Product design", "Website", "Not sure yet"],
  budgets: ["Under £20,000", "£20,000 to £50,000", "£50,000 to £100,000", "Over £100,000", "Not sure yet"],
  timelines: ["As soon as possible", "In the next 3 months", "In 3 to 6 months", "Later this year or next", "No fixed date"],
  sent: "Thank you. Your brief is with us, and we'll reply within two working days.",
};
