import type { Metadata } from "next";
import { ChalkFilter } from "@/components/ChalkFilter";
import { Header } from "@/components/Header";
import { Campaign100Amigos } from "@/components/Campaign100Amigos";
import { JsonLd } from "@/components/JsonLd";
import { SiteFooter } from "@/components/SiteFooter";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { getCampaignProgress } from "@/lib/campaign-stats";
import { SITE_URL } from "@/lib/campaign";

const PAGE_TITLE = "100 amigos para Casa MAgMA — Casa Liber";
const PAGE_DESCRIPTION =
  "Buscamos 100 personas que aporten por mes para sostener la casa donde viven mamás con sus hijos al salir de la cárcel.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: `${SITE_URL}/100amigos`,
  },
  openGraph: {
    title: "100 amigos para Casa MAgMA",
    description: PAGE_DESCRIPTION,
    url: `${SITE_URL}/100amigos`,
    siteName: "Casa Liber",
    locale: "es_AR",
    type: "website",
    images: [
      {
        url: "/images/100amigos/og_100amigos.jpg",
        width: 1200,
        height: 630,
        alt: "100 amigos para Casa MAgMA",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "100 amigos para Casa MAgMA",
    description: PAGE_DESCRIPTION,
    images: ["/images/100amigos/og_100amigos.jpg"],
  },
};

const campaignJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": `${SITE_URL}/100amigos#webpage`,
  url: `${SITE_URL}/100amigos`,
  name: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  inLanguage: "es-AR",
  isPartOf: { "@id": `${SITE_URL}/#website` },
  about: { "@id": `${SITE_URL}/#organization` },
};

// Se regenera cada 60 s; al guardar en /admin se invalida al instante.
export const revalidate = 60;

export default async function CienAmigosPage() {
  const progress = await getCampaignProgress();

  return (
    <>
      <JsonLd data={campaignJsonLd} />
      <ChalkFilter />
      <Header />
      <Campaign100Amigos progress={progress} />
      <SiteFooter />
      <WhatsAppButton />
    </>
  );
}
