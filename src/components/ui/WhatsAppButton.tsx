import { useLanguage } from '../../context/LanguageContext';

/**
 * Het WhatsApp-telefoonnummer in internationaal formaat (zonder + of spaties).
 * Dit zorgt ervoor dat de wa.me-link op zowel mobiel als desktop werkt.
 */
export const WHATSAPP_PHONE_NUMBER = '31616240609';

/**
 * Maakt een veilige WhatsApp-link met een vooraf ingevuld bericht.
 * Zo gebruiken de zwevende knop en andere WhatsApp-links op de site precies dezelfde URL.
 */
export const buildWhatsAppUrl = (message: string): string => {
  return `https://wa.me/${WHATSAPP_PHONE_NUMBER}?text=${encodeURIComponent(message)}`;
};

/**
 * Herbruikbaar WhatsApp-logo als schaalbare SVG zodat het op elke grootte scherp blijft.
 */
export const WhatsAppIcon = ({ className = 'w-7 h-7' }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    className={className}
  >
    <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.15 1.59 5.95L0 24l6.33-1.66a11.86 11.86 0 0 0 5.73 1.46h.01c6.55 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.45-8.42ZM12.07 21.8h-.01a9.86 9.86 0 0 1-5.03-1.38l-.36-.21-3.76.98 1-3.66-.24-.38a9.88 9.88 0 0 1-1.51-5.25c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.13 1.03 7 2.9a9.84 9.84 0 0 1 2.9 7c0 5.46-4.44 9.89-9.89 9.89Zm5.43-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Z" />
  </svg>
);

/**
 * Zwevende WhatsApp-knop rechtsonder in het scherm.
 *
 * - Blijft altijd zichtbaar tijdens het scrollen (`fixed`).
 * - Kiest automatisch het juiste vooraf ingevulde bericht op basis van de
 *   actieve taal (NL of EN) uit de LanguageContext.
 * - Opent veilig in een nieuw tabblad met een vaste groene achtergrond,
 *   een wit icoon en een subtiele hover-animatie.
 */
export const WhatsAppButton = () => {
  const { t } = useLanguage();
  const whatsappUrl = buildWhatsAppUrl(t('whatsapp.message'));

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t('whatsapp.aria_label')}
      className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-50 group flex items-center justify-center w-14 h-14 rounded-full bg-emerald-500 border border-emerald-300/50 text-white shadow-[0_8px_28px_rgba(16,185,129,0.35)] transition-all duration-300 ease-out hover:scale-105 hover:-translate-y-0.5 hover:bg-emerald-400 hover:border-emerald-200/80 hover:shadow-[0_0_28px_rgba(16,185,129,0.55)] focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300 focus-visible:ring-offset-2 focus-visible:ring-offset-thryve-dark"
    >
      <WhatsAppIcon className="w-7 h-7 transition-transform duration-300 ease-out group-hover:scale-110" />
    </a>
  );
};
