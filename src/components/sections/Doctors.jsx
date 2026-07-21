import { useRef } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation } from 'swiper/modules'
import { Star, ChevronLeft, ChevronRight, GraduationCap, Clock3 } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading.jsx'
import Reveal from '../ui/Reveal.jsx'
import Avatar from '../ui/Avatar.jsx'
import Button from '../ui/Button.jsx'
import { doctors } from '../../data.js'
import 'swiper/css'

export default function Doctors() {
  const prevRef = useRef(null)
  const nextRef = useRef(null)

  return (
    <section id="doctors" className="py-24">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="flex items-end justify-between mb-8 flex-wrap gap-4">
          <SectionHeading
            eyebrow="Our Doctors"
            title="Meet Our Expert Doctors"
            subtitle="Every doctor on our team is board-certified and hand-picked for both skill and bedside manner."
            className="!mb-0"
          />
          <div className="flex items-center gap-2 mb-12">
            <button
              ref={prevRef}
              className="w-10 h-10 rounded-full border border-slate-200 dark:border-night-border flex items-center justify-center text-ink hover:bg-primary hover:text-white hover:border-primary transition-colors"
              aria-label="Previous doctor"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              ref={nextRef}
              className="w-10 h-10 rounded-full border border-slate-200 dark:border-night-border flex items-center justify-center text-ink hover:bg-primary hover:text-white hover:border-primary transition-colors"
              aria-label="Next doctor"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>

        <Reveal>
          <Swiper
            modules={[Navigation]}
            onBeforeInit={(swiper) => {
              swiper.params.navigation.prevEl = prevRef.current
              swiper.params.navigation.nextEl = nextRef.current
            }}
            navigation={{ prevEl: prevRef.current, nextEl: nextRef.current }}
            spaceBetween={24}
            slidesPerView={1.15}
            breakpoints={{
              640: { slidesPerView: 2.2 },
              1024: { slidesPerView: 4 },
            }}
          >
            {doctors.map((doc) => (
              <SwiperSlide key={doc.name}>
                <div className="bg-white dark:bg-night-card border border-slate-100 dark:border-night-border rounded-xl2 p-6 shadow-soft h-full flex flex-col">
                  <Avatar name={doc.name} size="xl" className="mb-5" />
                  <h3 className="font-display font-semibold text-lg text-ink dark:text-white">{doc.name}</h3>
                  <p className="text-primary text-sm font-medium mb-3">{doc.dept}</p>

                  <div className="space-y-1.5 text-xs text-ink-soft dark:text-slate-400 mb-4">
                    <div className="flex items-center gap-1.5">
                      <Clock3 size={13} /> {doc.exp} experience
                    </div>
                    <div className="flex items-center gap-1.5">
                      <GraduationCap size={13} /> {doc.edu}
                    </div>
                  </div>

                  <div className="flex items-center gap-1 mb-5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        size={14}
                        className={i < Math.round(doc.rating) ? 'fill-amber-400 text-amber-400' : 'text-slate-200 dark:text-slate-700'}
                      />
                    ))}
                    <span className="text-xs text-ink-soft dark:text-slate-500 ml-1">{doc.rating}</span>
                  </div>

                  <div className="mt-auto flex flex-col gap-2">
                    <Button as="a" href="#appointment" className="!py-2.5 text-sm w-full">
                      Book Appointment
                    </Button>
                    <Button as="a" href="#" variant="secondary" className="!py-2.5 text-sm w-full">
                      View Profile
                    </Button>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </Reveal>
      </div>
    </section>
  )
}
