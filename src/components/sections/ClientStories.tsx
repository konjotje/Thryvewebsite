import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Card } from '../ui/Card';
import { CLIENT_STORIES_BY_LANG } from '../../constants/content';
import { useCallback, useEffect, useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { useLanguage } from '../../context/LanguageContext';

export const ClientStories = () => {
  const { language, t } = useLanguage();
  const stories = CLIENT_STORIES_BY_LANG[language];

  const [emblaRef, emblaApi] = useEmblaCarousel({ 
    align: 'start', 
    loop: true, 
    containScroll: 'trimSnaps'
  });
  const [selectedIndex, setSelectedIndex] = useState(0);

  const scrollPrev = useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on('select', onSelect);
    emblaApi.on('reInit', onSelect);
  }, [emblaApi, onSelect]);

  return (
    <section id="stories" className="py-16 md:py-24 bg-thryve-dark overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 1.0 }}
          className="text-center mb-16"
        >
          <div className="text-thryve-accent text-xs font-bold tracking-widest uppercase mb-4">{t('stories.badge')}</div>
          <h2 className="text-3xl md:text-5xl mb-6">{t('stories.title')}</h2>
          <p className="text-thryve-cream/80 text-[14px]">{t('stories.desc')}</p>
        </motion.div>
 
        <div className="relative group">
          <div className="absolute inset-x-0 -top-20 h-96 bg-emerald-500/10 blur-3xl rounded-full -z-10 pointer-events-none"></div>
          
          <div className="overflow-hidden py-8 -my-8" ref={emblaRef}>
            <div className="flex items-stretch -ml-6">
              {stories.map((story, i) => {
                // Omdat er op desktop 3 kaarten naast elkaar staan, is de kaart direct naast selectedIndex het midden.
                const middleIndex = (selectedIndex + 1) % stories.length;
                const isMiddle = i === middleIndex;

                return (
                  <div
                    key={i}
                    className={`flex-[0_0_85vw] sm:flex-[0_0_350px] lg:flex-[0_0_calc(33.333%)] min-w-0 h-auto pl-6 relative ${isMiddle ? 'lg:z-10' : 'lg:z-0'}`}
                  >
                    <Card 
                      className={`transition-all duration-500 ease-out flex flex-col h-full w-full ${
                        isMiddle
                          ? 'lg:scale-105 lg:shadow-[0_0_30px_rgba(16,185,129,0.22)] lg:opacity-100'
                          : 'lg:scale-95 lg:opacity-90'
                      }`}
                      innerClassName="p-6 h-full flex flex-col"
                    >
                      <div className="relative overflow-hidden rounded-xl group/img mb-6">
                        <img src={story.image} alt={`Resultaat van ${story.name}`} className="object-cover aspect-square w-full" referrerPolicy="no-referrer" />
                        <span className="absolute top-2 left-2 bg-black/50 text-white text-[10px] px-2 py-1 rounded-full uppercase tracking-wider font-semibold">{t('stories.before')}</span>
                        <span className="absolute top-2 right-2 bg-thryve-accent text-black text-[10px] px-2 py-1 rounded-full uppercase tracking-wider font-bold">{t('stories.after')}</span>
                      </div>
                      <div className="mb-3">
                        <h3 className="font-semibold text-lg">{story.title}</h3>
                      </div>
                      <p className="text-thryve-cream/60 text-sm leading-relaxed mb-6 flex-grow">
                        {story.desc}
                      </p>
                    </Card>
                  </div>
                );
              })}
            </div>
          </div>

          <button 
            className="hidden lg:flex absolute left-0 top-1/2 -translate-y-1/2 -translate-x-12 z-10 p-2 bg-thryve-accent rounded-full text-black hover:bg-white transition-colors"
            onClick={scrollPrev}
            aria-label="Previous result"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          
          <button 
            className="hidden lg:flex absolute right-0 top-1/2 -translate-y-1/2 translate-x-12 z-10 p-2 bg-thryve-accent rounded-full text-black hover:bg-white transition-colors"
            onClick={scrollNext}
            aria-label="Next result"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
        
        {emblaApi && (
          <div className="flex justify-center gap-2 mt-8 lg:hidden">
             {emblaApi.scrollSnapList().map((_, index) => (
              <button
                key={index}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${index === selectedIndex ? 'bg-thryve-accent w-8' : 'bg-white/20 hover:bg-white/40'}`}
                onClick={() => emblaApi.scrollTo(index)}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
