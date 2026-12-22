import { CONTACT } from '../content/shared';
import type { Dictionary } from '../content';

/** Enlace directo a WhatsApp con el mensaje del chequeo gratis ya escrito. */
export const freeCheckHref = (dict: Dictionary) =>
  `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(dict.securityPage.whatsappMessage)}`;
