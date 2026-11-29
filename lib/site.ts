/* Site-wide contact constants. WhatsApp is the secondary, human option on
   every page (the PLG spec); the number is the one Hari gave on 29 Nov 2026. */

export const WHATSAPP_NUMBER = "919710859794";          // international format, digits only
export const WHATSAPP_DISPLAY = "+91 97108 59794";

export const WHATSAPP_DEFAULT = "Hi Vovix, I run a ______ and would like to know what to try first.";

/* A wa.me link with a prefilled message. Clicks on it are tracked as
   whatsapp_clicked by the analytics layer; no handler needed.            */
export const whatsapp = (text: string = WHATSAPP_DEFAULT) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
