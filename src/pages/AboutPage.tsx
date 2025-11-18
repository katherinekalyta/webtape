export default function AboutPage() {
    return (
      <div>
        <section className="py-20 bg-gradient-to-br from-spider-sand/20 to-white">
          <div className="max-w-7xl mx-auto px-6">
            <div className="max-w-3xl">
              <h1 className="text-4xl md:text-5xl font-bold text-spider-slate mb-6">
                About Us
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed">
              WebTape is a team of innovators dedicated to creating a next-generation medical tape that solves real problems for sensitive-skin patients, caregivers, and clinicians. Our interdisciplinary team blends strengths in supply chain, operations, finance, marketing, and technology to bring a safer, more comfortable adhesive solution to life. 
              What began as a class project has grown into a mission-driven venture focused on performance, accessibility, and patient-centered design.
              </p>
            </div>
          </div>
        </section>
  
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="text-3xl font-bold text-spider-slate mb-12 text-center">
              Meet the Team
            </h2>
  
            <div className="grid md:grid-cols-5 gap-12">
              <div className="text-center">
                <div className="w-32 h-32 bg-spider-ice rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-4xl">👤</span>
                </div>
                <h3 className="text-xl font-semibold text-spider-slate mb-1">
                  Sam Stavrakos
                </h3>
                <p className="text-spider-crimson font-medium mb-2">CEO</p>
                <p className="text-gray-600 text-sm">
                 Sam leads WebTape’s strategy, operations, and long-term vision. With experience in supply chain and international consulting in London, he drives company growth through strategic planning and major corporate decision-making.
                </p>
              </div>
  
              <div className="text-center">
                <div className="w-32 h-32 bg-spider-lavender rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-4xl">👤</span>
                </div>
                <h3 className="text-xl font-semibold text-spider-slate mb-1">
                  Anshi Sharma
                </h3>
                <p className="text-spider-crimson font-medium mb-2">COO</p>
                <p className="text-gray-600 text-sm">
                 Anshi manages production, logistics, and supply chain execution. Her background in finance and analytics ensures WebTape is manufactured safely, efficiently, and with strong supplier partnerships.
                </p>
              </div>
  
              <div className="text-center">
                <div className="w-32 h-32 bg-spider-sand/50 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-4xl">👤</span>
                </div>
                <h3 className="text-xl font-semibold text-spider-slate mb-1">
                  Tristan Wakefield
                </h3>
                <p className="text-spider-crimson font-medium mb-2">CFO</p>
                <p className="text-gray-600 text-sm">
                 Tristan oversees all financial functions, including planning, budgeting, and capital strategy. His experience in investment management and biotech communications guides WebTape’s financial health and growth.
                </p>
              </div>

              <div className="text-center">
                <div className="w-32 h-32 bg-spider-crimson/60 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-4xl">👤</span>
                </div>
                <h3 className="text-xl font-semibold text-spider-slate mb-1">
                  Kendall Palazzi
                </h3>
                <p className="text-spider-crimson font-medium mb-2">CMO</p>
                <p className="text-gray-600 text-sm">
                 Kendall leads branding, marketing, and communications for WebTape. Drawing on agency and PR experience, she shapes campaigns that strengthen brand awareness and patient-centered storytelling.
                </p>
              </div>

              <div className="text-center">
                <div className="w-32 h-32 bg-spider-grass/60 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-4xl">👤</span>
                </div>
                <h3 className="text-xl font-semibold text-spider-slate mb-1">
                  Katherine Kalyta
                </h3>
                <p className="text-spider-crimson font-medium mb-2">CIO</p>
                <p className="text-gray-600 text-sm">
                 Katherine manages information systems, data operations, and digital infrastructure. With expertise in financial modeling, analytics, and logistics, she ensures accuracy, efficiency, and seamless technology integration across the company.
                </p>
              </div>

            </div>
          </div>
        </section>
  
        <section className="py-20 bg-spider-ice/30">
          <div className="max-w-7xl mx-auto px-6">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl font-bold text-spider-slate mb-6">
                Our Mission
              </h2>
              <p className="text-gray-600 leading-relaxed text-lg">
               Our mission is to design a medical-grade adhesive solution that prioritizes comfort, safety, and usability for all patients—especially those with sensitive skin. Through innovative materials, thoughtful engineering, and interdisciplinary collaboration, WebTape aims to redefine what medical tape can be.
              </p>
            </div>
          </div>
        </section>
      </div>
    )
  }