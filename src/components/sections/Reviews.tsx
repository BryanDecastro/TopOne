import { useRef } from 'react';
import { ChevronLeft, ChevronRight, MessageSquareQuote, Star } from 'lucide-react';
import { business, instagramDmUrl, type Review } from '../../config/business';
import { fmt, useI18n } from '../../i18n';
import { ExternalLink } from '../ui/ExternalLink';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';

function Stars({ rating }: { rating: number }) {
  const { t } = useI18n();
  return (
    <span className="flex gap-0.5" role="img" aria-label={fmt(t.reviews.ratingLabel, { rating })}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} aria-hidden="true" className={`h-4 w-4 ${i < rating ? 'fill-accent text-accent' : 'text-line'}`} />
      ))}
    </span>
  );
}

function ReviewCard({ review }: { review: Review }) {
  const { t, locale } = useI18n();
  const initials = review.author.split(/\s+/).map((p) => p[0]).slice(0, 2).join('').toUpperCase();
  return (
    <article className="card flex h-full flex-col p-6">
      <div className="flex items-center gap-3">
        <span aria-hidden="true" className="flex h-11 w-11 items-center justify-center rounded-full bg-panel font-semibold text-silver ring-1 ring-line">
          {initials}
        </span>
        <div className="min-w-0">
          <p className="truncate font-semibold text-white">{review.author}</p>
          <p className="text-xs text-muted">
            {review.source && fmt(t.reviews.via, { source: review.source })}
            {review.date && ` · ${new Date(review.date).toLocaleDateString(locale, { year: 'numeric', month: 'short' })}`}
          </p>
        </div>
      </div>
      {review.rating && (
        <div className="mt-4">
          <Stars rating={review.rating} />
        </div>
      )}
      <blockquote className="mt-3 flex-1 text-[0.95rem] italic leading-relaxed text-silver">“{review.text}”</blockquote>
      {review.url && (
        <ExternalLink href={review.url} className="mt-4 self-start text-sm font-medium text-white underline underline-offset-4 hover:text-accent-soft">
          {t.reviews.readOriginal}
        </ExternalLink>
      )}
    </article>
  );
}

export function Reviews() {
  const { t } = useI18n();
  const trackRef = useRef<HTMLUListElement>(null);
  const reviews = business.reviews;
  const reviewLink = business.social.googleReviews || instagramDmUrl;

  const scroll = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector('li');
    const amount = card ? card.getBoundingClientRect().width + 20 : el.clientWidth;
    el.scrollBy({ left: dir * amount, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  };

  return (
    <section id="reviews" aria-labelledby="reviews-title" className="border-y border-white/5 bg-ink-2/60 py-20 sm:py-28">
      <div className="container-x">
        <SectionHeading id="reviews-title" title={t.reviews.heading} sub={t.reviews.sub} />

        {reviews.length === 0 ? (
          <Reveal className="card mx-auto flex max-w-2xl flex-col items-center p-8 text-center sm:p-12">
            <MessageSquareQuote className="h-12 w-12 text-accent" aria-hidden="true" strokeWidth={1.4} />
            <h3 className="mt-5 font-display text-3xl font-semibold uppercase">{t.reviews.emptyTitle}</h3>
            <p className="mt-3 max-w-lg text-silver">{t.reviews.emptyText}</p>
            <ExternalLink href={reviewLink} className="btn-outline mt-7">
              {t.reviews.leaveReview}
            </ExternalLink>
          </Reveal>
        ) : (
          <div className="relative">
            <ul
              ref={trackRef}
              aria-roledescription="carousel"
              className="-mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-px-5 px-5 pb-4 [scrollbar-width:none] sm:-mx-8 sm:scroll-px-8 sm:px-8 [&::-webkit-scrollbar]:hidden"
            >
              {reviews.map((r, i) => (
                <li key={`${r.author}-${i}`} className="w-[86%] shrink-0 snap-start sm:w-[calc(50%-10px)] lg:w-[calc(33.333%-14px)]">
                  <ReviewCard review={r} />
                </li>
              ))}
            </ul>
            {reviews.length > 1 && (
              <div className="mt-6 flex justify-center gap-3">
                <button type="button" onClick={() => scroll(-1)} aria-label={t.reviews.prev} className="flex h-12 w-12 items-center justify-center rounded-full border border-line bg-panel text-white hover:border-accent">
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                <button type="button" onClick={() => scroll(1)} aria-label={t.reviews.next} className="flex h-12 w-12 items-center justify-center rounded-full border border-line bg-panel text-white hover:border-accent">
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
