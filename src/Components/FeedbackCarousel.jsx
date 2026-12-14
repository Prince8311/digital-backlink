import { useRef } from 'react';
import { useMediaQuery } from '@mui/material';
import { Swiper, SwiperSlide } from 'swiper/react';
import { A11y, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/a11y';
import 'swiper/css/pagination';
import '../Styles/FeedbackCarousel.css';

const samples = [
    ['Aditi Rao', '2026-11-28', 5, 'The audit gave our developers a short list of fixes in priority order. We knew exactly where to start on Monday morning.'],
    ['Daniel Lee', '2026-11-16', 4, 'I appreciated getting to review each publication before outreach began. The team explained why each one made sense for our audience.'],
    ['Meera Shah', '2026-10-22', 5, 'Our content calendar finally reflects the questions customers ask our sales team. The briefs are clear enough for a new writer to pick up.'],
    ['Oliver James', '2026-10-07', 5, 'The monthly reports showed which pages were bringing in enquiries. That helped us decide which services to feature next.'],
    ['Nisha Patel', '2026-09-18', 4, 'We had a tight deadline for a product launch. The team kept us updated and made time for a final round of edits.'],
    ['Sam Rivera', '2026-09-03', 5, 'They walked us through our search data and showed us how to check results ourselves. We still use that process every week.'],
];
const dateFormat = new Intl.DateTimeFormat('en-GB', { dateStyle: 'medium', timeZone: 'UTC' });

export default function FeedbackCarousel() {
    const slider = useRef(null);
    const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
    return (
        <section className="review-section" aria-labelledby="reviews-title">
            <div className="review-inner">
                <header>
                    <div>
                        <span className="review-label">Sample reviews</span>
                        <h2 id="reviews-title">Client <span>feedback</span></h2>
                    </div>
                    <div className="review-controls">
                        {['Previous', 'Next'].map(direction => (
                            <button key={direction} type="button" aria-label={`${direction} review`}
                                onClick={() => direction === 'Next' ? slider.current.slideNext() : slider.current.slidePrev()}>
                                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M4 12h16m-7-7 7 7-7 7" />
                                </svg>
                            </button>
                        ))}
                    </div>
                </header>
                <Swiper modules={[A11y, Pagination]} onSwiper={instance => { slider.current = instance; }}
                    rewind speed={reducedMotion ? 0 : 480} spaceBetween={20} pagination={{ clickable: true }}
                    breakpoints={{ 680: { slidesPerView: 2 }, 1050: { slidesPerView: 3 } }}>
                    {samples.map(([name, date, rating, message]) => (
                        <SwiperSlide key={name}>
                            <article>
                                <div className="review-person">
                                    <span className="review-avatar" aria-hidden="true">{name.split(' ').map(word => word[0]).join('')}</span>
                                    <div><h3>{name}</h3><time dateTime={date}>{dateFormat.format(new Date(date))}</time></div>
                                    <span className="review-rating" role="img" aria-label={`${rating} out of 5 stars`}>
                                        <span aria-hidden="true">★</span>{rating.toFixed(1)}
                                    </span>
                                </div>
                                <blockquote>{message}</blockquote>
                            </article>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </section>
    );
}
