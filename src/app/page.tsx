import type { Metadata } from "next";
import { ChalkFilter } from "@/components/ChalkFilter";
import { CampaignBanner } from "@/components/CampaignBanner";
import { CampaignPopup } from "@/components/CampaignPopup";
import { Header } from "@/components/Header";
import { Hero, Divider } from "@/components/Hero";
import { JsonLd } from "@/components/JsonLd";
import { Quienes } from "@/components/Quienes";
import { Programas } from "@/components/Programas";
// Oculto temporalmente (A1): el foco actual es el aportante individual
// import { WhyJoin } from "@/components/WhyJoin";
// import { Niveles } from "@/components/Niveles";
import { Club } from "@/components/Club";
import { SiteFooter } from "@/components/SiteFooter";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { getCampaignProgress } from "@/lib/campaign-stats";
import {
  INSTAGRAM_URL,
  SITE_URL,
} from "@/lib/campaign";

const HOME_TITLE = "Casa Liber | Acompañamiento al salir de la cárcel, La Plata";
const HOME_DESCRIPTION =
  "Asociación civil de La Plata que acompaña a mujeres y a sus hijos e hijas en la salida del encierro. Conocé Casa MAgMA, nuestro dispositivo convivencial, y cómo sumarte.";

export const metadata: Metadata = {
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  alternates: {
    canonical: SITE_URL,
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "NGO",
      "@id": `${SITE_URL}/#organization`,
      name: "Casa Liber",
      alternateName: ["Casa Libertad", "Asociación Civil Casa Libertad"],
      url: SITE_URL,
      logo: `${SITE_URL}/icon.png`,
      image: `${SITE_URL}/images/100amigos/og_100amigos.jpg`,
      description: HOME_DESCRIPTION,
      email: "casalibertadlaplata@gmail.com",
      address: {
        "@type": "PostalAddress",
        addressLocality: "La Plata",
        addressRegion: "Buenos Aires",
        addressCountry: "AR",
      },
      areaServed: {
        "@type": "Country",
        name: "Argentina",
      },
      sameAs: [INSTAGRAM_URL],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Casa Liber",
      inLanguage: "es-AR",
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
  ],
};

// Se regenera cada 60 s; al guardar en /admin se invalida al instante.
export const revalidate = 60;

export default async function Home() {
  const progress = await getCampaignProgress();

  return (
    <>
      <JsonLd data={organizationJsonLd} />
      <a
        className="absolute top-0 left-[-9999px] z-[100] rounded-br-[10px] bg-verde px-[18px] py-2.5 font-bold text-white focus:left-0"
        href="#quienes"
      >
        Saltar al contenido
      </a>
      <ChalkFilter />
      <CampaignBanner progress={progress} />
      <Header />
      <main>
        <Hero />
        <Club />
        <Divider />
        <Quienes />
        <Programas />
        {/* Oculto temporalmente (A1): se vuelve a habilitar cuando se definan los niveles para empresas */}
        {/* <Niveles /> */}
        {/* <WhyJoin /> */}
      </main>
      <SiteFooter />
      <WhatsAppButton />
      <CampaignPopup progress={progress} />
    </>
  );
}
