import settings from '../content/settings.json';

const isSet = (v: string) => Boolean(v) && v !== 'TODO';
const digits = (v: string) => v.replace(/\D/g, '');

export const hasPhone = isSet(settings.phone);
export const hasWhatsApp = isSet(settings.whatsapp);

export const telHref = hasPhone ? `tel:+${digits(settings.phone)}` : '/contact';

export function whatsappHref(message: string = settings.whatsappMessage) {
  if (!hasWhatsApp) return '/contact';
  return `https://wa.me/${digits(settings.whatsapp)}?text=${encodeURIComponent(message)}`;
}
