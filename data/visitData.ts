import { brandConfig } from "./brandConfig";

export const visitData = {
  eyebrow: "FIND SANCTUARY",
  heading: "Come say hello.",
  subheading:
    "We are located in the heart of Greenwich Village on MacDougal Street. Walk-ins are always welcomed with a warm bowl.",
  address: brandConfig.address,
  hours: brandConfig.hours,
  contacts: [
    {
      type: "phone",
      label: "Telephone",
      value: brandConfig.phone,
      href: `tel:${brandConfig.phoneRaw}`,
    },
    {
      type: "whatsapp",
      label: "WhatsApp Concierge",
      value: "Chat with us",
      href: brandConfig.whatsappUrl,
    },
    {
      type: "instagram",
      label: "Instagram Journal",
      value: brandConfig.instagramHandle,
      href: brandConfig.instagramUrl,
    },
    {
      type: "email",
      label: "Inquiries & Private Events",
      value: brandConfig.email,
      href: `mailto:${brandConfig.email}`,
    },
  ],
  transitNotes: [
    { title: "Subway", detail: "2 minute walk from W 4th St – Wash Sq Station" },
    { title: "Pickup & Delivery", detail: "Typically available daily 9:00 AM – 5:00 PM" },
    { title: "Hours", detail: "Open daily 9:00 AM – 9:00 PM" },
  ],
  mapEmbedUrl:
    "https://maps.google.com/maps?q=116%20MacDougal%20St%2C%20New%20York%2C%20NY%2010012&t=&z=16&ie=UTF8&iwloc=&output=embed",
};
