import React, { useState } from 'react';
import { Skeleton } from '@/components/ui/skeleton';
import { useTranslation } from '@/i18n/LanguageContext.jsx';

const BookingIframe = () => {
  const { t } = useTranslation();
  const [isLoading, setIsLoading] = useState(true);

  return (
    <section id="booking" className="py-16 md:py-24 bg-gradient-to-b from-white to-muted/20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-4">
            {t('booking.title')}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {t('booking.desc')}
          </p>
        </div>

        <div className="relative w-full min-h-[600px] md:min-h-[750px] rounded-2xl overflow-hidden shadow-2xl border border-border/50 bg-white">
          {isLoading && (
            <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-white p-8">
              <Skeleton className="w-full max-w-md h-16 mb-8 rounded-xl" />
              <Skeleton className="w-full h-[400px] rounded-xl" />
            </div>
          )}
          <iframe
            src="https://book.centraletaxivtcparis.fr/"
            title="Module de réservation Centrale Taxi VTC Paris"
            className="absolute inset-0 w-full h-full border-0"
            onLoad={() => setIsLoading(false)}
            allow="geolocation"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
};

export default BookingIframe;
