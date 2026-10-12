import React from 'react';
import { CheckCircle2 } from 'lucide-react';

const ComfortSection = () => {
  const features = [
    'Sièges en cuir ergonomiques',
    'Connexion Wi-Fi haut débit gratuite',
    'Climatisation multi-zones personnalisable',
    'Bouteilles d\'eau et rafraîchissements',
    'Chargeurs pour tous vos appareils',
    'Presse du jour et magazines'
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-muted/30 to-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Text Content */}
          <div className="order-2 lg:order-1 space-y-8">
            <div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-secondary mb-6 leading-tight">
                Confort moderne pour une expérience de première classe
              </h2>
              <p className="text-lg text-foreground/80 leading-relaxed">
                Nous croyons que votre trajet doit être aussi agréable que votre destination. 
                C'est pourquoi tous nos véhicules sont équipés des dernières technologies et 
                aménagements pour vous garantir un voyage relaxant et productif.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-foreground/80 font-medium">{feature}</span>
                </div>
              ))}
            </div>

            <div className="pt-4">
              <p className="text-secondary font-semibold text-lg border-l-4 border-primary pl-4 italic">
                "L'excellence n'est pas une option, c'est notre standard pour chaque course."
              </p>
            </div>
          </div>

          {/* Image */}
          <div className="order-1 lg:order-2 relative">
            <div className="absolute inset-0 bg-secondary/10 rounded-3xl transform translate-x-4 translate-y-4 -z-10" />
            <img 
              src="https://horizons-cdn.hostinger.com/7a72ea70-cb24-40a5-8422-fec4efc28e77/1c33b13f7a13ae01f946b7666e8628d7.jpg" 
              alt="Femme d'affaires profitant du confort d'un VTC premium" 
              className="rounded-3xl shadow-2xl w-full h-[500px] object-cover"
            />
          </div>

        </div>
      </div>
    </section>
  );
};

export default ComfortSection;