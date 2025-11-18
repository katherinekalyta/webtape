import { Link } from 'react-router-dom'
import webTapeImage from '../assets/logo.png'

export default function HomePage() {
  return (
    <div>
      <section className="min-h-[80vh] bg-gradient-to-br from-spider-ice/30 to-white flex items-center">
        <div className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-5xl md:text-6xl font-bold text-spider-slate leading-tight">
              Where <span className="text-spider-crimson">Strength</span>
              <br />
              <span className="text-spider-slate">Meets</span>
              <span className="text-spider-crimson"> Sensitivity</span>
            </h1>

            <div className="mt-8">
              <Link
                to="/product"
                className="inline-flex items-center gap-2 text-spider-slate font-medium group"
              >
                <span className="w-10 h-10 bg-spider-slate text-white rounded-full flex items-center justify-center group-hover:bg-spider-crimson transition-colors">
                  →
                </span>
                Learn More
              </Link>
            </div>

            <div className="mt-8 pt-8 border-t border-gray-200 max-w-sm">
              <p className="text-gray-600 text-sm leading-relaxed">
                WebTape's <span className="text-spider-crimson">mission</span> is to redefine medical adhesives through compassion,
                technology, and design - helping people stick with confidence and comfort.
              </p>
            </div>
          </div>

          <div className="flex justify-center">
            <div className="w-80 h-70 bg-gradient-to-br from-spider-lavender to-spider-ice rounded-3xl shadow-2xl flex items-center justify-center overflow-hidden">
  <img src={webTapeImage} alt='WebTape' className='h-[25rem] w-[20rem] object-contain'/>
</div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-8 rounded-2xl bg-spider-ice/20 hover:bg-spider-ice/40 transition-colors">
              <h3 className="text-xl font-semibold text-spider-slate mb-2">
               Ultra-Gentle for Sensitive Skin
              </h3>
              <p className="text-gray-600">
              Made from biocompatible spider silk to reduce irritation, redness, and discomfort—perfect for long-term wear.
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-spider-lavender/20 hover:bg-spider-lavender/40 transition-colors">
              <h3 className="text-xl font-semibold text-spider-slate mb-2">
               Stays On Through Sweat & Motion
              </h3>
              <p className="text-gray-600">
              Our moisture-activated adhesive strengthens over time, keeping devices and dressings secure in any condition.
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-spider-sand/20 hover:bg-spider-sand/40 transition-colors">
              <h3 className="text-xl font-semibold text-spider-slate mb-2">
                Breathable, Flexible & Skin-Like
              </h3>
              <p className="text-gray-600">
                Electrospun silk and liquid-metal mesh move naturally with the body, preventing sweat buildup and discomfort.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}