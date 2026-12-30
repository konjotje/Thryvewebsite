import { motion } from 'motion/react';
import { MessageCircle, ClipboardList, CalendarCheck2, type LucideIcon } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

/**
 * Beschrijft één enkele stap in de tijdlijn van het aanmeldproces.
 */
interface OnboardingStep {
  /** Het volgnummer van de stap (1, 2 of 3). */
  number: number;
  /** De sleutel voor de vertaling van het staplabel (bijv. "Stap 1" / "Step 1"). */
  labelKey: string;
  /** De sleutel voor de vertaling van de korte uitleg bij deze stap. */
  textKey: string;
  /** Het Lucide-icoon dat visueel bij de stap past. */
  icon: LucideIcon;
}

/**
 * De drie vaste stappen van het aanmeldproces in de juiste volgorde.
 * Alle teksten worden via LanguageContext opgehaald in NL of ENG.
 */
const ONBOARDING_STEPS: OnboardingStep[] = [
  {
    number: 1,
    labelKey: 'onboarding.step1.label',
    textKey: 'onboarding.step1.text',
    icon: MessageCircle,
  },
  {
    number: 2,
    labelKey: 'onboarding.step2.label',
    textKey: 'onboarding.step2.text',
    icon: ClipboardList,
  },
  {
    number: 3,
    labelKey: 'onboarding.step3.label',
    textKey: 'onboarding.step3.text',
    icon: CalendarCheck2,
  },
];

/**
 * Visuele tijdlijn-infographic voor het "Aanmeldproces" / "Onboarding Process".
 *
 * - Staat direct onder de titel "Klaar om te starten?" in de Contact-sectie.
 * - Op desktop staan de 3 stappen naast elkaar met een horizontale verbindingslijn.
 * - Op mobiel staan de 3 stappen onder elkaar met een verticale verbindingslijn.
 * - Past zich automatisch aan de gekozen taal (NL of ENG) aan.
 */
export const OnboardingTimeline = () => {
  const { t } = useLanguage();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.7 }}
      className="max-w-4xl mx-auto mt-6 mb-10"
      aria-label={t('onboarding.subtitle')}
    >
      {/* Subtitel boven de drie stappen */}
      <p className="text-center font-heading text-xs font-bold tracking-[0.22em] uppercase text-thryve-accent mb-8">
        {t('onboarding.subtitle')}
      </p>

      {/* Container voor de tijdlijn: verticaal op mobiel, horizontaal vanaf tablet/desktop */}
      <div className="relative">
        {/* Horizontale verbindingslijn (alleen zichtbaar op tablet/desktop) */}
        <div
          aria-hidden="true"
          className="hidden md:block absolute top-7 left-[16.666%] right-[16.666%] h-px bg-gradient-to-r from-emerald-400/20 via-emerald-400/60 to-emerald-400/20"
        />

        {/* Verticale verbindingslijn (alleen zichtbaar op mobiel) */}
        <div
          aria-hidden="true"
          className="md:hidden absolute top-7 bottom-7 left-7 w-px -translate-x-1/2 bg-gradient-to-b from-emerald-400/60 via-emerald-400/40 to-emerald-400/20"
        />

        <ol className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 relative">
          {ONBOARDING_STEPS.map((step, index) => {
            const Icon = step.icon;

            return (
              <motion.li
                key={step.number}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.5, delay: index * 0.12 }}
                className="relative flex md:flex-col items-start md:items-center gap-4 md:gap-0 text-left md:text-center group"
              >
                {/* Cirkel met icoon en klein stapnummer */}
                <div className="relative shrink-0 md:mb-5">
                  <div className="w-14 h-14 rounded-2xl bg-thryve-card/90 backdrop-blur-sm border border-emerald-400/40 flex items-center justify-center text-white shadow-[0_6px_20px_rgba(0,0,0,0.3)] transition-all duration-300 group-hover:border-emerald-300/80 group-hover:scale-105 group-hover:shadow-[0_0_24px_rgba(16,185,129,0.35)]">
                    <Icon className="w-6 h-6" aria-hidden="true" />
                  </div>

                  {/* Kleine nummerbadge in de hoek */}
                  <span
                    aria-hidden="true"
                    className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-emerald-500 text-thryve-card font-heading text-xs font-bold flex items-center justify-center shadow-md"
                  >
                    {step.number}
                  </span>
                </div>

                {/* Tekstblok met stapnaam en korte omschrijving */}
                <div className="pt-1 md:pt-0 max-w-xs mx-0 md:mx-auto">
                  <span className="block font-heading text-xs font-bold tracking-widest uppercase text-thryve-accent mb-1.5">
                    {t(step.labelKey)}
                  </span>
                  <p className="text-[14px] text-thryve-cream/85 leading-relaxed">
                    {t(step.textKey)}
                  </p>
                </div>
              </motion.li>
            );
          })}
        </ol>
      </div>
    </motion.div>
  );
};
