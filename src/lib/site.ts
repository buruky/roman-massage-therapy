/** Business facts. Edit here only. Source: the client's Tally intake form and Jane booking page. */
export const site = {
  name: "Roman Massage Therapy",
  owner: "Stiroman Tesfamichael",
  tagline: "Massage therapy and facials on Macleod Trail, Calgary.",
  // TODO: confirm with the client that this is the domain they own (their Jane page links to it).
  url: "https://romanmassage.com",
  bookingUrl: "https://romanmassagetherapy.janeapp.com/",
  phone: { display: "(403) 228-4763", tel: "+14032284763" },
  email: "romanhandmassage@gmail.com",
  address: {
    // TODO: postal code not given by the client.
    street: "5920 Macleod Trail SW, Suite 430",
    city: "Calgary",
    region: "AB",
  },
  hours: { days: "Monday to Sunday", time: "9 am to 9 pm", opens: "09:00", closes: "21:00" },
  mapUrl:
    "https://www.google.com/maps/search/?api=1&query=5920+Macleod+Trail+SW+Suite+430+Calgary+AB",
  socials: [
    { name: "Instagram", url: "https://www.instagram.com/romanestheticsspecialist" },
    { name: "TikTok", url: "https://www.tiktok.com/@romans.massage" },
  ],
};

/** Empty on the real site. Next does not add it to image paths by itself. */
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Jane page with the free times for one treatment. */
export const bookTreatmentUrl = (janeId: number) =>
  `${site.bookingUrl}#/staff_member/1/treatment/${janeId}`;

export const nav = [
  { label: "Treatments", href: "/treatments" },
  { label: "Care guide", href: "/before-and-after" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];
