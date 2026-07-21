import { Swiper, SwiperSlide } from 'swiper/react'
import { Star, GraduationCap, Clock3 } from 'lucide-react'
import Avatar from '../ui/Avatar.jsx'
import { doctors, departments } from '../../data.js'
import 'swiper/css'

export default function DoctorsTab({ onNavigate }) {
  return (
    <div className="pt-5 pb-8">
      <div className="px-4">
        <h1 className="font-display font-bold text-2xl text-ink dark:text-white mb-1">Our Doctors</h1>
        <p className="text-sm text-ink-soft dark:text-slate-400 mb-4">Swipe to browse specialists.</p>
      </div>

      <div className="flex gap-2 overflow-x-auto app-scroll px-4 pb-4">
        {['All', ...departments.slice(0, 5).map((d) => d.name)].map((f, i) => (
          <button
            key={f}
            className={`shrink-0 px-4 py-2 rounded-full text-xs font-semibold border ${
              i === 0
                ? 'bg-primary text-white border-primary'
                : 'bg-white dark:bg-night-card text-ink-soft dark:text-slate-400 border-slate-200 dark:border-night-border'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <Swiper spaceBetween={16} slidesPerView={1.1} className="px-4 pb-2">
        {doctors.map((doc) => (
          <SwiperSlide key={doc.name}>
            <div className="bg-white dark:bg-night-card border border-slate-100 dark:border-night-border rounded-xl2 p-5 shadow-soft">
              <div className="flex items-center gap-4 mb-4">
                <Avatar name={doc.name} size="lg" />
                <div>
                  <h3 className="font-display font-semibold text-lg text-ink dark:text-white leading-tight">{doc.name}</h3>
                  <p className="text-primary text-sm font-medium">{doc.dept}</p>
                  <div className="flex items-center gap-1 mt-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} size={12} className={i < Math.round(doc.rating) ? 'fill-amber-400 text-amber-400' : 'text-slate-200'} />
                    ))}
                    <span className="text-xs text-ink-soft dark:text-slate-500 ml-1">{doc.rating}</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-4 text-xs text-ink-soft dark:text-slate-400 mb-5">
                <span className="flex items-center gap-1"><Clock3 size={13} /> {doc.exp}</span>
                <span className="flex items-center gap-1"><GraduationCap size={13} /> {doc.edu}</span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => onNavigate('appointment')}
                  className="bg-primary text-white font-display font-semibold text-sm py-2.5 rounded-xl"
                >
                  Book
                </button>
                <button className="border border-slate-200 dark:border-night-border text-ink dark:text-white font-display font-semibold text-sm py-2.5 rounded-xl">
                  Profile
                </button>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  )
}
