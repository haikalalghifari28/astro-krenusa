export const routes = {
  home: { id: "/", en: "/" },
  about: { id: "/tentang-kami", en: "/about-us" },
  services: { id: "/layanan", en: "/services" },
  projects: { id: "/proyek", en: "/projects" },
  clients: { id: "/klien", en: "/clients" },
  contact: { id: "/kontak", en: "/contact" },
  articles: { id: "/artikel", en: "/articles" },

  // Sub-halaman Layanan
  serviceStrengthening: {
    id: "/layanan/perkuatan-struktur",
    en: "/services/structural-strengthening",
  },
  serviceCrackInjection: {
    id: "/layanan/injeksi-crack",
    en: "/services/crack-injection",
  },
} as const;

export type RouteKey = keyof typeof routes;
