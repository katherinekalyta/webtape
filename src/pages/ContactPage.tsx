import { useState } from 'react'

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission here
    console.log('Form submitted:', formData)
    alert('Thank you for your message! We will get back to you soon.')
    setFormData({ name: '', email: '', message: '' })
  }

  return (
    <div>
      <section className="py-20 bg-gradient-to-br from-spider-ice/30 to-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold text-spider-slate mb-6">
              Contact Us
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
             Have questions about WebTape? Whether you're a patient, clinic, or hospital, our team is here to help. Send us a message and we’ll respond as soon as possible.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16">
            <div>
              <h2 className="text-2xl font-bold text-spider-slate mb-6">
                Get in Touch
              </h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-spider-crimson focus:border-transparent outline-none transition-shadow"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-spider-crimson focus:border-transparent outline-none transition-shadow"
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    required
                    rows={6}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-spider-crimson focus:border-transparent outline-none transition-shadow resize-none"
                    placeholder="Tell us how we can help — product questions, orders, samples, or support."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-spider-crimson text-white py-3 rounded-lg font-medium hover:bg-opacity-90 transition-colors"
                >
                  Send Message
                </button>
              </form>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-spider-slate mb-6">
                Other Ways to Reach Us
              </h2>

              <div className="space-y-8">
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-spider-ice rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-xl">📧</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-spider-slate mb-1">
                      Email
                    </h3>
                    <p className="text-gray-600">team@webtape.com</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-spider-lavender/50 rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-xl">📍</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-spider-slate mb-1">
                      Location
                    </h3>
                    <p className="text-gray-600">
                        Delaware HQ
                      <br />
                        Manufacturing & Distribution: Florida, USA
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-[#B33951]/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-xl">🏥</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-spider-slate mb-1">
                     For Healthcare Providers
                    </h3>
                    <p className="text-gray-600">
                        providers@webtapehealth.com
                      <br />
                        (Inquiries for clinics, hospitals, or GPO partners)
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-spider-sand/30 rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-xl">🕐</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-spider-slate mb-1">
                      Response Time
                    </h3>
                    <p className="text-gray-600">
                      We typically respond within 24-48 hours.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-12 p-6 bg-spider-slate/5 rounded-2xl">
                <h3 className="font-semibold text-spider-slate mb-2">
                 Medical Product Notice
                </h3>
                <p className="text-gray-600 text-sm">
                 WebTape is a Class I medical device. For questions about compatibility, ordering, or clinical use, please reach out to our support team.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}