export const SITE_URL = "https://casaliber.com.ar";
export const INSTAGRAM_URL = "https://www.instagram.com/casalibertadlp/";
export const INSTAGRAM_HANDLE = "@casalibertadlp";
export const WHATSAPP_NUMBER = "5492214345701";
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`;
export const TRANSFER_ALIAS = "casalibertad.lp";

export type AmigosProgress = {
  amigos: number;
  meta: number;
};

export type MonthlyTier = {
  id: string;
  amountLabel: string;
  description: string;
  buttonLabel: string;
  href: string;
  featured?: boolean;
};

export const MONTHLY_TIERS: MonthlyTier[] = [
  {
    id: "6000",
    amountLabel: "$6.000 por mes",
    description: "Sos uno de los 100.",
    buttonLabel: "Sumarme con $6.000",
    href: "https://mpago.la/2ANWBwK",
    featured: true,
  },
  {
    id: "10000",
    amountLabel: "$10.000 por mes",
    description: "Sos uno de los 100 y cubrís el lugar de alguien que hoy no puede.",
    buttonLabel: "Sumarme con $10.000",
    href: "https://mpago.la/2pxZVsp",
  },
  {
    id: "30000",
    amountLabel: "$30.000 por mes",
    description: "Sos uno de los 100 y sostenés la casa por cinco.",
    buttonLabel: "Sumarme con $30.000",
    href: "https://mpago.la/2T8KZ3L",
  },
];

export type OneTimeOption = {
  id: string;
  label: string;
  href: string;
};

export const ONE_TIME_OPTIONS: OneTimeOption[] = [
  {
    id: "20000",
    label: "$20.000",
    href: "https://mpago.la/2cCjEoj",
  },
  {
    id: "otro",
    label: "Otro monto",
    href: "https://link.mercadopago.com.ar/casalibertadlp",
  },
];

export const SHARE_WHATSAPP_MESSAGE =
  "Estoy apoyando a Casa MAgMA, una casa donde mamás que salieron de la cárcel viven con sus hijos chicos. Buscan 100 amigos que aporten por mes. Mirá: casaliber.com.ar/100amigos";

export const SHARE_WHATSAPP_URL = `https://wa.me/?text=${encodeURIComponent(
  SHARE_WHATSAPP_MESSAGE
)}`;
