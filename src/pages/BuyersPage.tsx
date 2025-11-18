export default function BuyersPage() {
    return (
      <div>
        <section className="py-20 bg-gradient-to-br from-spider-crimson/10 to-white">
          <div className="max-w-7xl mx-auto px-6">
            <div className="max-w-3xl">
              <h1 className="text-4xl md:text-5xl font-bold text-spider-slate mb-6">
               Who We Serve
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed">
               Discover how WebTape supports patients, providers, and healthcare systems with skin-safe, high-performance medical tape.
              </p>
            </div>
          </div>
        </section>
  
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="text-3xl font-bold text-spider-slate mb-12 text-center">
              Who Is This For?
            </h2>
  
            <div className="grid md:grid-cols-2 gap-8">
              <div className="p-8 border border-gray-200 rounded-2xl hover:border-spider-crimson transition-colors">
                <div className="text-4xl mb-4">🏥</div>
                <h3 className="text-xl font-semibold text-spider-slate mb-3">
                 Hospitals & Healthcare Institutions
                </h3>
                <p className="text-gray-600 mb-4">
                 Bulk-use medical tape buyers focused on safety, consistency, and cost-effective performance.
                </p>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-center gap-2">
                    <span className="text-spider-crimson">✓</span>
                    Reduced irritation → fewer dressing changes
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-spider-crimson">✓</span>
                    Reliable adhesion for long wear
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-spider-crimson">✓</span>
                    Hypoallergenic
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-spider-crimson">✓</span>
                    Reliable adhesion for long wear
                    </li>
                </ul>
              </div>
  
              <div className="p-8 border border-gray-200 rounded-2xl hover:border-spider-crimson transition-colors">
                <div className="text-4xl mb-4">🩺</div>
                <h3 className="text-xl font-semibold text-spider-slate mb-3">
                  Dermatology, Endocrinology & Wound-Care Offices
                </h3>
                <p className="text-gray-600 mb-4">
                 Clinics treating patients with fragile or sensitive skin.
                </p>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-center gap-2">
                    <span className="text-spider-crimson">✓</span>
                    Proven skin compatibility
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-spider-crimson">✓</span>
                    No residue or tearing on removal
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-spider-crimson">✓</span>
                    Small-batch orders available
                  </li>
                </ul>
              </div>
  
              <div className="p-8 border border-gray-200 rounded-2xl hover:border-spider-crimson transition-colors">
                <div className="text-4xl mb-4">💙</div>
                <h3 className="text-xl font-semibold text-spider-slate mb-3">
                 Patients Using Glucose Monitors, Insulin Pumps & Wearable Devices
                </h3>
                <p className="text-gray-600 mb-4">
                 Daily users who need comfort AND adhesion.
                </p>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-center gap-2">
                    <span className="text-spider-crimson">✓</span>
                    Comfortable during workouts & sleep
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-spider-crimson">✓</span>
                    Prevents rashes, itching, and allergic reactions
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-spider-crimson">✓</span>
                    Eliminates the need for sprays, lotions, or barrier films
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-spider-crimson">✓</span>
                    Long-wear moisture-activated adhesion
                  </li>
                </ul>
              </div>
  
              <div className="p-8 border border-gray-200 rounded-2xl hover:border-spider-crimson transition-colors">
                <div className="text-4xl mb-4">🔧</div>
                <h3 className="text-xl font-semibold text-spider-slate mb-3">
                 Post-Op & Recovery Patients
                </h3>
                <p className="text-gray-600 mb-4">
                 Users who require reliable tape that won’t damage skin.
                </p>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-center gap-2">
                    <span className="text-spider-crimson">✓</span>
                    Gentle, low-trauma removal
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-spider-crimson">✓</span>
                    Secure adhesion over bandages
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-spider-crimson">✓</span>
                    Breathable material supports healing
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>
  
        <section className="py-20 bg-spider-slate text-white">
          <div className="max-w-7xl mx-auto px-6 text-center">
            <h2 className="text-3xl font-bold mb-6">Ready to Try WebTape?</h2>
            <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
              Experience skin-safe, high-performance medical tape trusted by patients and healthcare providers.
            </p>
            <a
              href="/contact"
              className="inline-block bg-spider-crimson text-white px-8 py-3 rounded-full font-medium hover:bg-opacity-90 transition-colors"
            >
              Contact Us Today
            </a>
          </div>
        </section>
      </div>
    )
  }