import { Swiper, SwiperSlide } from 'swiper/react'
import { Pagination, Autoplay } from 'swiper/modules'
import { Star, Quote } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading.jsx'
import Reveal from '../ui/Reveal.jsx'
import Avatar from '../ui/Avatar.jsx'
import { testimonials } from '../../data.js'
import 'swiper/css'
import 'swiper/css/pagination'

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-ink dark:bg-night-surface relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
      <div className="max-w-7xl mx-auto px-6 md:px-8 relative">
        <SectionHeading
          eyebrow="Patient Testimonials"
          title="Stories From the People We Care For"
          subtitle="Real feedback from patients across our departments — unedited, and always welcome."
          align="center"
          className="[&_h2]:text-white [&_p]:text-slate-400"
        />

        <Reveal>
          <Swiper
            modules={[Pagination, Autoplay]}
            spaceBetween={24}
            slidesPerView={1}
            centeredSlides={false}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            pagination={{ clickable: true, el: '.testimonial-pagination' }}
            breakpoints={{ 768: { slidesPerView: 2 }, 1024: { slidesPerView: 3 } }}
            className="pb-12"
          >
            {testimonials.map((t) => (
              <SwiperSlide key={t.name}>
                <div className="bg-white/5 border border-white/10 rounded-xl2 p-7 h-full backdrop-blur">
                  <Quote size={26} className="text-primary-light mb-4" />
                  <p className="text-slate-200 leading-relaxed mb-6 text-sm">{t.quote}</p>
                  <div className="flex items-center gap-3">
                    <Avatar name={t.name} size="sm" />
                    <div>
                      <div className="font-semibold text-white text-sm">{t.name}</div>
                      <div className="text-xs text-slate-500">{t.tag}</div>
                    </div>
                    <div className="ml-auto flex gap-0.5">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} size={12} className={i < t.rating ? 'fill-amber-400 text-amber-400' : 'text-slate-700'} />
                      ))}
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
          <div className="testimonial-pagination flex justify-center gap-2 [&_.swiper-pagination-bullet]:w-2 [&_.swiper-pagination-bullet]:h-2 [&_.swiper-pagination-bullet]:rounded-full [&_.swiper-pagination-bullet]:bg-white/20 [&_.swiper-pagination-bullet-active]:bg-primary-light [&_.swiper-pagination-bullet]:cursor-pointer" />
        </Reveal>
      </div>
    </section>
  )
}
