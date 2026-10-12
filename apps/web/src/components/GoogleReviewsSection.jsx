import React, { useState, useEffect } from 'react';
import { Star, Plus, Loader2, ExternalLink } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useTranslation } from '@/i18n/LanguageContext.jsx';
import apiServerClient from '@/lib/apiServerClient.js';

// Fallback rating shown until the API responds (real value observed on Google).
const FALLBACK_RATING = 4.2;
const GOOGLE_REVIEWS_URL = 'https://maps.app.goo.gl/4uGk6TCn4NeQLu6d9';

const GoogleReviewsSection = () => {
  const { t } = useTranslation();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let active = true;
    setLoading(true);
    apiServerClient
      .fetch('/google-reviews')
      .then(async (res) => {
        if (!res.ok) throw new Error('fetch failed');
        const json = await res.json();
        if (active) {
          setData(json);
          setError(false);
        }
      })
      .catch(() => {
        if (active) setError(true);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const rating = data?.rating ?? FALLBACK_RATING;
  const total = data?.total;
  const reviews = data?.reviews ?? [];
  const reviewsUrl = data?.url || GOOGLE_REVIEWS_URL;

  const renderStars = (count) => (
    <div className="flex text-yellow-400">
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          className={`w-4 h-4 ${i < count ? 'fill-current' : 'fill-none text-yellow-200'}`}
        />
      ))}
    </div>
  );

  return (
    <section className="py-16 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">
            {t('reviews.title')}
          </h2>
          <div className="flex items-center justify-center space-x-2">
            <span className="text-2xl font-bold">{Number(rating).toFixed(1)}</span>
            <div className="flex text-yellow-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-6 h-6 fill-current" />
              ))}
            </div>
            {total != null && (
              <span className="text-sm text-gray-500 ml-2">
                {total} {t('reviews.basedOn')}
              </span>
            )}
          </div>
        </div>

        {loading && (
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(4)].map((_, i) => (
              <Card key={i} className="bg-white">
                <CardContent className="p-6 animate-pulse">
                  <div className="flex gap-1 mb-3">
                    {[...Array(5)].map((_, j) => (
                      <div key={j} className="w-4 h-4 rounded bg-gray-200" />
                    ))}
                  </div>
                  <div className="space-y-2 mb-4">
                    <div className="h-3 bg-gray-200 rounded w-full" />
                    <div className="h-3 bg-gray-200 rounded w-4/5" />
                    <div className="h-3 bg-gray-200 rounded w-2/3" />
                  </div>
                  <div className="h-3 bg-gray-200 rounded w-1/2" />
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {!loading && error && (
          <div className="text-center max-w-xl mx-auto">
            <p className="text-gray-600 mb-6">{t('reviews.empty')}</p>
            <Button asChild variant="outline" className="rounded-xl">
              <a href={reviewsUrl} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="w-4 h-4 mr-2" />
                {t('reviews.viewAll')}
              </a>
            </Button>
          </div>
        )}

        {!loading && !error && reviews.length === 0 && (
          <div className="text-center max-w-xl mx-auto">
            <p className="text-gray-600 mb-6">{t('reviews.empty')}</p>
            <Button asChild variant="outline" className="rounded-xl">
              <a href={reviewsUrl} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="w-4 h-4 mr-2" />
                {t('reviews.viewAll')}
              </a>
            </Button>
          </div>
        )}

        {!loading && !error && reviews.length > 0 && (
          <>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {reviews.slice(0, 8).map((review, index) => (
                <Card key={index} className="bg-white hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-3 mb-3">
                      {review.profilePhoto ? (
                        <img
                          src={review.profilePhoto}
                          alt={review.author}
                          className="w-9 h-9 rounded-full object-cover"
                          loading="lazy"
                        />
                      ) : (
                        <div className="w-9 h-9 rounded-full bg-secondary/10 flex items-center justify-center text-secondary font-semibold text-sm">
                          {review.author?.charAt(0)?.toUpperCase()}
                        </div>
                      )}
                      <div className="min-w-0">
                        <p className="font-medium text-gray-900 truncate text-sm">
                          {review.author}
                        </p>
                        {review.relativeTime && (
                          <p className="text-xs text-gray-500">{review.relativeTime}</p>
                        )}
                      </div>
                    </div>
                    {renderStars(review.rating)}
                    <p className="text-gray-700 mt-3 mb-2 line-clamp-4 text-sm">
                      “{review.text}”
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="mt-10 flex flex-col sm:flex-row gap-3 justify-center items-center">
              <Button asChild variant="outline" className="rounded-xl">
                <a href={reviewsUrl} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="w-4 h-4 mr-2" />
                  {t('reviews.viewAll')}
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-6 text-base rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <a
                  href="https://g.page/r/CXjFqx86zAVcEBM/review"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Plus className="w-5 h-5 mr-2" />
                  {t('reviews.add')}
                </a>
              </Button>
            </div>
          </>
        )}

        {loading && (
          <div className="mt-10 flex justify-center text-gray-400">
            <Loader2 className="w-6 h-6 animate-spin" />
          </div>
        )}
      </div>
    </section>
  );
};

export default GoogleReviewsSection;
