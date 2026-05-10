import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const SITE = {
  name: "Moradabad Brass Atelier",
  tagline: "Cast · finished · packed · shipped — from Brass City, since 1991",
  unitAddress: "A-216, Ginnori Street, Sirsi, Moradabad 244001, India",
  phone: "+91 8043 810994",
  phoneHref: "+918043810994",
  whatsapp: "https://wa.me/918043810994",
  email: "trade@moradabadbrass.example",
  ig: "#",
  fb: "#",
  indiamart: "https://www.indiamart.com/",
  hsCode: "74199930",
  iec: "0501XXXXXX",
  epchMember: "EPCH/MOB/2014",
  fobPorts: "FOB Mundra · Nhava Sheva",
} as const;
