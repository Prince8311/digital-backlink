import { useRef } from 'react';
import { useMediaQuery } from '@mui/material';
import { Swiper, SwiperSlide } from 'swiper/react';
import { A11y, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/a11y';
import 'swiper/css/pagination';
import '../Styles/FeedbackCarousel.css';

const dateFormat = new Intl.DateTimeFormat('en-GB', { dateStyle: 'medium', timeZone: 'UTC' });

export default function FeedbackCarousel({ feedbacks }) {
    const slider = useRef(null);
    const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
    return (
        <section className="review-section" aria-labelledby="reviews-title">
            <div className="review-inner">
                <header>
                    <div>
                        <span className="review-label">Customer reviews</span>
                        <h2 id="reviews-title">Client <span>feedback</span></h2>
                    </div>
                    {feedbacks.length > 1 && <div className="review-controls">
                        {['Previous', 'Next'].map(direction => (
                            <button key={direction} type="button" aria-label={`${direction} review`}
                                onClick={() => direction === 'Next' ? slider.current.slideNext() : slider.current.slidePrev()}>
                                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M4 12h16m-7-7 7 7-7 7" />
                                </svg>
                            </button>
                        ))}
                    </div>}
                </header>
                <Swiper modules={[A11y, Pagination]} onSwiper={instance => { slider.current = instance; }}
                    rewind speed={reducedMotion ? 0 : 480} spaceBetween={20} pagination={{ clickable: true }}
                    breakpoints={{ 680: { slidesPerView: 2 }, 1050: { slidesPerView: 3 } }}>
                    {feedbacks.map(({ id, name, created_at, rating, message }) => {
                        const date = created_at?.slice(0, 10);
                        return (
                        <SwiperSlide key={id}>
                            <article>
                                <div className="review-person">
                                    <span className="review-avatar" aria-hidden="true">{name.split(' ').map(word => word[0]).join('')}</span>
                                    <div><h3>{name}</h3>{Number.isFinite(Date.parse(date)) && <time dateTime={date}>{dateFormat.format(new Date(date))}</time>}</div>
                                    <span className="review-rating" role="img" aria-label={`${rating} out of 5 stars`}>
                                        <span aria-hidden="true">★</span>{Number(rating).toFixed(1)}
                                    </span>
                                </div>
                                <blockquote>{message}</blockquote>
                            </article>
                        </SwiperSlide>
                        );
                    })}
                </Swiper>
            </div>
        </section>
    );
}
